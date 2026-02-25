import type { FileRejection } from 'react-dropzone';
import type {
  FileType,
  UploadedFile,
  UploadingFiles,
  UseFileUploadParams,
} from './use-file-upload.types';
import { DialogName } from '@repo/constants/dialogs';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { clientEnv } from '@repo/env/client';
import { useCaptchaStore } from '@repo/stores/captcha-store';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useFileUploadStore } from '@repo/stores/file-upload-store';
import { Button } from '@repo/ui/button';
import { isFileTypeImage, readFileAsDataURL } from '@repo/utils/file';
import { generateId } from '@repo/utils/generate-id';
import { useMutation } from '@tanstack/react-query';
import imageCompression from 'browser-image-compression';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useFilePicker } from 'use-file-picker';

import {
  FileAmountLimitValidator,
  FileSizeValidator,
} from 'use-file-picker/validators';
import { useShallow } from 'zustand/shallow';
import { toast } from '@/components/toast';
import { useDropzoneContext } from '@/contexts/dropzone-context';

import { uploadFiles, uploadFilesFree } from '@/services/upload-files';
import { useUserStoreContext } from '@/stores/user-store';

import { useTriggerAuthIfNoUser } from '../use-trigger-auth';
import { useUploadProgress } from '../use-upload-progress';
import {
  ACCEPTED_FILE_TYPES,
  ACCEPTED_MIMETYPES,
  FILE_PICK_TOAST_ERRORS,
  FILE_UPLOADING_EMPTY_STATE,
  MAX_COMPRESSED_IMAGE_SIZE_MB,
  MAX_COMPRESSED_IMAGE_WIDTH_OR_HEIGHT_PX,
  MAX_FILE_SIZE_MB,
  MAX_FILES_ALLOWED,
} from './use-file-upload.constants';

/**
 * Hook to handle file upload
 * @param {UseFileUploadParams} params - The parameters for the file upload hook.
 */
export const useFileUpload = ({
  id: chatId,
  onFilesUpdated,
  dropzoneEnabled = true,
  shouldAllowFileUpload = true,
  isLandingPage = false,
  maxFilesAllowed = MAX_FILES_ALLOWED,
  maxFileSizeInMB = MAX_FILE_SIZE_MB,
  acceptedMimeTypes = ACCEPTED_MIMETYPES,
  acceptedFileTypes = ACCEPTED_FILE_TYPES,
}: UseFileUploadParams) => {
  const { setDropzone, setIsDragActive } = useDropzoneContext();
  const user = useUserStoreContext((state) => state.user);

  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [uploadingFiles, setUploadingFiles] = useState<UploadingFiles>(
    FILE_UPLOADING_EMPTY_STATE
  );

  const {
    progress: uploadProgress,
    startProgress,
    resetProgress,
  } = useUploadProgress();
  const setGlobalIsFilesUploading = useFileUploadStore(
    (state) => state.setIsFileUploading
  );
  const abortControllersRef = useRef<Map<string, AbortController>>(new Map());

  const triggerAuthIfNoUser = useTriggerAuthIfNoUser();

  const { openDialog: openProModal, isAnyDialogOpen } = useDialogStore(
    useShallow((state) => ({
      openDialog: state.openDialog,
      isAnyDialogOpen: state.isAnyDialogOpen,
    }))
  );

  const pathname = usePathname();

  const fileSizeInBytes = maxFileSizeInMB * 1024 * 1024;
  const { captchaAction } = useCaptchaStore();
  const getCaptchaToken = useCallback(() => {
    return useCaptchaStore.getState().token;
  }, []);

  const { mutate: uploadFile } = useMutation({
    mutationFn: async ({
      selectedFiles,
      filesContent,
    }: {
      selectedFiles: File[];
      filesContent: string[];
    }) => {
      startProgress();
      const initialProgress = selectedFiles.map((_, idx) => idx * 5);
      const uploadingFilesWithId = selectedFiles.map((f) => {
        return {
          id: generateId(),
          name: f.name,
          size: f.size,
          type: f.type,
          lastModified: f.lastModified,
        };
      });

      setUploadingFiles({
        files: uploadingFilesWithId,
        filesContent,
        filesProgress: initialProgress,
      });
      setGlobalIsFilesUploading(selectedFiles.length > 0);

      const processedFiles = await Promise.all(
        selectedFiles.map(async (file) => {
          // Check if file is an image type that can be compressed
          if (isFileTypeImage(file.type)) {
            try {
              return await imageCompression(file, {
                maxSizeMB: MAX_COMPRESSED_IMAGE_SIZE_MB,
                maxWidthOrHeight: MAX_COMPRESSED_IMAGE_WIDTH_OR_HEIGHT_PX,
                useWebWorker: true,
              });
            } catch {
              // Return original file if compression fails
              return file;
            }
          }
          // Return non-image files unchanged
          return file;
        })
      );

      const uploadPromises = processedFiles.map(async (file, index) => {
        const fileId = uploadingFilesWithId[index].id;
        const controller = new AbortController();
        abortControllersRef.current.set(fileId, controller);

        try {
          const result = user
            ? await uploadFiles([file], controller)
            : await uploadFilesFree([file], controller, getCaptchaToken());

          return { file, result, fileId };
        } finally {
          abortControllersRef.current.delete(fileId);
        }
      });

      const results = await Promise.allSettled(uploadPromises);

      const successfulUploads = results
        .filter((r) => r.status === 'fulfilled')
        .map((r) => {
          const { value } = r;
          return {
            id: generateId(),
            name: value.file.name,
            type: value.file.type,
            url:
              value.result.files.find((f) => f.name === value.file.name)?.url ??
              '',
          };
        });

      return successfulUploads;
    },

    onError: () => {
      resetProgress();
      setUploadingFiles(FILE_UPLOADING_EMPTY_STATE);
      setGlobalIsFilesUploading(false);
    },

    onSuccess: (data) => {
      resetProgress();
      setUploadingFiles(FILE_UPLOADING_EMPTY_STATE);
      setGlobalIsFilesUploading(false);

      if (data.length === 0) return;

      setFiles((prev) => {
        const updated = [...prev, ...data];

        onFilesUpdated(updated);
        return updated;
      });
    },
  });

  const uploadFilesWithCaptcha = useCallback(
    async (selectedFiles: File[], filesContent: string[]) => {
      if (!user && clientEnv.NEXT_PUBLIC_IS_PRODUCTION_DEPLOYMENT) {
        captchaAction(async () => {
          uploadFile({ selectedFiles, filesContent });
        });
        return;
      }

      uploadFile({ selectedFiles, filesContent });
    },
    [captchaAction, uploadFile, user]
  );

  const { openFilePicker, clear } = useFilePicker({
    readAs: 'DataURL',
    accept: acceptedFileTypes,
    multiple: true,
    validators: [
      new FileAmountLimitValidator({ max: maxFilesAllowed }),
      new FileSizeValidator({ maxFileSize: fileSizeInBytes }),
    ],

    onFilesSuccessfullySelected: async ({ plainFiles, filesContent }) => {
      if (!shouldAllowFileUpload) {
        triggerAuthIfNoUser();
        openProModal(DialogName.PRO_MODAL);
        return;
      }

      if (files.length + plainFiles.length > maxFilesAllowed) {
        toast.error(`You can only upload up to ${maxFilesAllowed} files`);

        return;
      }

      const filesData = filesContent.map((file) => file.content);

      uploadFilesWithCaptcha(plainFiles, filesData);
    },

    onFilesRejected: (error) => {
      if (error?.errors[0].name === 'FileAmountLimitError') {
        toast.error(`You can only upload up to ${maxFilesAllowed} files`);
      } else if (error?.errors[0].name === 'FileSizeError') {
        toast.error(`File size should be less than ${maxFileSizeInMB}MB`);
      } else {
        toast.error(FILE_PICK_TOAST_ERRORS.Default);
      }
    },
  });

  const removeFile = (id: string, from: FileType = 'uploaded') => {
    if (from === 'uploading') {
      const controller = abortControllersRef.current.get(id);
      if (controller) {
        controller.abort();
        abortControllersRef.current.delete(id);
      }

      setUploadingFiles((prev) => ({
        ...prev,
        files: prev.files.filter((file) => file.id !== id),
      }));

      return;
    }

    setFiles((prev) => {
      const updated = prev.filter((file) => file.id !== id);

      onFilesUpdated(updated);
      return updated;
    });
  };

  const removeAllFiles = () => {
    // Abort all pending uploads
    abortControllersRef.current.forEach((controller) => controller.abort());
    abortControllersRef.current.clear();

    clear();
    setFiles([]);
    setUploadingFiles(FILE_UPLOADING_EMPTY_STATE);
    setGlobalIsFilesUploading(false);
  };

  const onFilePaste = async (e: ClipboardEvent) => {
    if (!shouldAllowFileUpload) {
      if (isLandingPage) {
        toast.warning('File upload is a pro feature', {
          renderCta() {
            return (
              <Link href={ABSOLUTE_ROUTES.AUTH}>
                <Button
                  variant="outline"
                  size="sm"
                  className="hover:bg-surface-warning-hover text-body-m rounded-xl text-warning"
                  onClick={() => toast.dismiss()}
                >
                  Log In
                </Button>
              </Link>
            );
          },
        });
        return;
      }
      triggerAuthIfNoUser();
      openProModal(DialogName.PRO_MODAL);
      return;
    }
    if (uploadingFiles?.files.length) {
      toast.warning('Please wait for the uploaded files to finish loading');
      return;
    }
    if (e.clipboardData === null) return;

    const items = Array.from(e.clipboardData.items);

    const filesData: string[] = [];

    const clipboardFilesPromises = items.map(async (item) => {
      if (item.kind === 'file') {
        const file = item.getAsFile();
        const extensions = acceptedFileTypes.map((type) => type.slice(1));
        if (!extensions.some((type) => file?.type.includes(type))) {
          toast.error(
            'File type not supported\nPlease try to upload some other file'
          );
          return [];
        }
        if (file) {
          const fileContent = await readFileAsDataURL(file);
          filesData.push(fileContent);
        }
        return file ? [file] : [];
      }
      return [];
    });
    const clipboardFiles = (await Promise.all(clipboardFilesPromises)).flat();

    if (clipboardFiles.length === 0) {
      return;
    }

    if (files.length + clipboardFiles.length > maxFilesAllowed) {
      toast.error(`You can upload up to ${maxFilesAllowed} files`);
      return;
    }

    uploadFilesWithCaptcha(clipboardFiles, filesData);
  };

  /**
   * useDropzone hook registers the method, and does not update the ref
   * So, we need to use a ref to store the method and update it when the files or loading state changes
   */
  const onDropAcceptedRef = useRef<(acceptedFiles: File[]) => void>(() => {});
  onDropAcceptedRef.current = async (acceptedFiles: File[]) => {
    if (!shouldAllowFileUpload) {
      setIsDragActive(false);
      triggerAuthIfNoUser();
      openProModal(DialogName.PRO_MODAL);
      return;
    }
    setIsDragActive(false);

    if (uploadingFiles?.files.length) {
      toast.warning('Please wait for the uploaded files to finish loading');
      return;
    }

    if (acceptedFiles.length === 0) {
      return;
    }

    if (files.length + acceptedFiles.length > maxFilesAllowed) {
      toast.error(`You can upload up to ${maxFilesAllowed} files`);
      return;
    }

    if (acceptedFiles.length > 0) {
      const filesData = await Promise.all(
        acceptedFiles.map((file) => readFileAsDataURL(file))
      );
      uploadFilesWithCaptcha(acceptedFiles, filesData);
    }
  };

  const onDropRejected = (fileRejections: FileRejection[]) => {
    setIsDragActive(false);

    if (
      fileRejections.some((file) =>
        file.errors.some((error) => error.code === 'file-invalid-type')
      )
    ) {
      toast.error(
        'File type not supported\nPlease try to upload some other file'
      );
      return;
    }

    if (
      fileRejections.some((file) =>
        file.errors.some((error) => error.code === 'file-too-large')
      )
    ) {
      toast.error(`File size should be less than ${maxFileSizeInMB}MB`);
      return;
    }

    if (
      fileRejections.some((file) =>
        file.errors.some((error) => error.code === 'too-many-files')
      )
    ) {
      toast.error(`You can upload up to ${maxFilesAllowed} files`);
    }
  };

  const dropzone = useDropzone({
    maxFiles: maxFilesAllowed,
    accept: acceptedMimeTypes,
    maxSize: fileSizeInBytes,
    disabled:
      !!uploadingFiles.files.length ||
      !dropzoneEnabled ||
      !shouldAllowFileUpload,
    noKeyboard: true,
    noClick: true,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
    onDropAccepted: (acceptedFiles: File[]) => {
      onDropAcceptedRef.current(acceptedFiles);
    },
    onDropRejected,
  });

  useEffect(() => {
    setDropzone(dropzone);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uploadingFiles, dropzoneEnabled]);

  useEffect(() => {
    const controllers = abortControllersRef.current;
    return () => {
      controllers.forEach((controller) => controller.abort());
      controllers.clear();
    };
  }, [chatId]);

  useEffect(() => {
    if (uploadingFiles.files.length > 0) {
      setUploadingFiles((prev) => ({
        ...prev,
        filesProgress: prev.files.map((_, idx) => {
          const offset = idx * 5;
          const fileProgress = Math.max(
            0,
            Math.min(85, uploadProgress - offset)
          );
          return fileProgress;
        }),
      }));
    }
  }, [uploadProgress, uploadingFiles.files.length]);

  useEffect(() => {
    const handleKeyDown = (ev: KeyboardEvent) => {
      if ((ev.metaKey || ev.ctrlKey) && ev.key === 'u') {
        ev.preventDefault();
        if (
          !isAnyDialogOpen() &&
          pathname !== ABSOLUTE_ROUTES.AUTH &&
          !isLandingPage
        ) {
          openFilePicker();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openFilePicker, isAnyDialogOpen, pathname, isLandingPage]);

  return {
    openFilePicker,
    uploadingFiles,
    removeFile,
    removeAllFiles,
    onFilePaste,
    files,
    setFiles,
  };
};
