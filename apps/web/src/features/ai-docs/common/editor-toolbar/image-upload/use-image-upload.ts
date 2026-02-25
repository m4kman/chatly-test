import type { UploadedFile } from '@/hooks/use-file-upload/use-file-upload.types';
import type { ChatFileContent } from '@/types/chat';

import { isFileTypeImage } from '@repo/utils/file';
import { useCallback, useEffect, useRef } from 'react';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { SessionAction } from '@/contexts/ai-docs/docs-chat-context/docs-chat-context.constants';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';
import { useFileUpload } from '@/hooks/use-file-upload';
import {
  ACCEPTED_IMAGE_FILE_TYPES,
  IMAGE_MIMETYPES,
} from '@/hooks/use-file-upload/use-file-upload.constants';

export const useImageUpload = () => {
  const { id, trackAction } = useDocsChatContext();
  const { editor, setEditable } = useDocsEditorContext();
  const processedFileIds = useRef<Set<string>>(new Set());
  const insertedLoaders = useRef<Map<string, string>>(new Map());

  const handleFileUpload = useCallback(
    (uploadedFiles: UploadedFile[]) => {
      const parsedFiles = uploadedFiles.map<ChatFileContent>((file) => {
        if (isFileTypeImage(file.type)) {
          return {
            id: file.id,
            name: file.name,
            mimetype: file.type,
            type: 'image_url',
            file_url: {
              url: file.url,
              meta_data: {
                name: file.name,
              },
            },
          };
        }

        return {
          id: file.id,
          name: file.name,
          mimetype: file.type,
          type: 'file',
          file_url: {
            url: file.url,
            meta_data: {
              name: file.name,
            },
          },
        };
      });

      const imageFiles = parsedFiles.filter(
        (file) =>
          file.type === 'image_url' && !processedFileIds.current.has(file.id)
      );

      if (imageFiles.length > 0 && editor) {
        imageFiles.forEach((imageFile) => {
          let replaced = false;
          editor.state.doc.descendants((node, pos) => {
            if (
              !replaced &&
              node.type.name === 'imageLoader' &&
              node.attrs.name === imageFile.name
            ) {
              editor
                .chain()
                .focus()
                .command(({ tr }) => {
                  tr.setMeta('addToHistory', false);
                  tr.deleteRange(pos, pos + node.nodeSize);
                  return true;
                })
                .insertContentAt(pos, {
                  type: 'image',
                  attrs: {
                    src: imageFile.file_url.url,
                    alt: imageFile.name,
                    width: 50,
                    height: 50,
                    title: imageFile.name,
                  },
                })
                .run();
              replaced = true;
            }
          });

          if (!replaced) {
            editor
              .chain()
              .focus()
              .insertContent({
                type: 'image',
                attrs: {
                  src: imageFile.file_url.url,
                  alt: imageFile.name,
                  width: 50,
                  height: 50,
                  title: imageFile.name,
                },
              })
              .run();
          }

          processedFileIds.current.add(imageFile.id);
        });
      }
      setEditable(true);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [editor]
  );

  const { openFilePicker, uploadingFiles, files } = useFileUpload({
    id,
    shouldAllowFileUpload: true,
    onFilesUpdated: handleFileUpload,
    dropzoneEnabled: false,
    acceptedMimeTypes: IMAGE_MIMETYPES,
    acceptedFileTypes: ACCEPTED_IMAGE_FILE_TYPES,
    maxFilesAllowed: 1000,
  });

  useEffect(() => {
    if (!editor) return;

    const currentUploadingIds = new Set(uploadingFiles.files.map((f) => f.id));

    const newFiles = uploadingFiles.files.filter(
      (file) =>
        isFileTypeImage(file.type) && !insertedLoaders.current.has(file.id)
    );

    if (newFiles.length > 0) {
      const content = newFiles.map((file) => {
        insertedLoaders.current.set(file.id, file.name);
        return {
          type: 'imageLoader',
          attrs: { name: file.name },
        };
      });
      editor
        .chain()
        .focus()
        .command(({ tr }) => {
          tr.setMeta('addToHistory', false);
          return true;
        })
        .insertContent(content)
        .run();
    }

    const failedNames: string[] = [];
    insertedLoaders.current.forEach((name, placeholderId) => {
      if (!currentUploadingIds.has(placeholderId)) {
        const isSuccess = files.some((f) => f.name === name);

        if (!isSuccess) {
          failedNames.push(name);
        }
        insertedLoaders.current.delete(placeholderId);
      }
    });

    if (failedNames.length > 0) {
      editor.commands.command(({ tr, dispatch }) => {
        if (dispatch) {
          tr.setMeta('addToHistory', false);
          const { doc } = tr;
          doc.descendants((node, pos) => {
            if (
              node.type.name === 'imageLoader' &&
              failedNames.includes(node.attrs.name)
            ) {
              tr.deleteRange(pos, pos + node.nodeSize);
            }
          });
        }
        return true;
      });
    }
  }, [uploadingFiles, files, editor]);

  const handleOpenFilePicker = useCallback(() => {
    setEditable(false);
    openFilePicker();
    trackAction(SessionAction.IMAGE_UPLOAD_USED);
  }, [setEditable, openFilePicker, trackAction]);

  return {
    openFilePicker: handleOpenFilePicker,
  };
};
