import type { ImageGenPresets } from '@repo/types/remote-config';
import type { RefObject } from 'react';
import type { SubmitHandler, UseFormReturn } from 'react-hook-form';
import type {
  UploadedFile,
  UploadingFiles,
} from '@/hooks/use-file-upload/use-file-upload.types';
import type { PromptBoxSchemaType } from '@/schemas/prompt-box';
import type { ChatFileContent } from '@/types/chat';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import {
  ANALYTICS_SESSION_STORAGE_KEYS,
  SUBSCRIPTION_SESSION_STORAGE_KEYS,
} from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_TRIGGERS } from '@repo/constants/analytic-events/subscription-popup-trigger';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { SubscriptionProductType } from '@repo/types/subscription';
import { isFileTypeImage } from '@repo/utils/file';
import { isLandingPageRoute } from '@repo/utils/url';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { useCallback, useEffect, useMemo } from 'react';
import { useWatch } from 'react-hook-form';
import { useIsClient } from 'usehooks-ts';
import { useShallow } from 'zustand/react/shallow';
import { toast } from '@/components/toast';
import { APIEndpointsEnum } from '@/constants/api-constants';
import { IMAGE_GEN_SEARCH_PARAMS } from '@/constants/image-generation';
import { useImageGenerationFormContext } from '@/contexts/image-generation-form-context';
import { useImageGenConfigContext } from '@/contexts/image-generation/image-gen-config-context';
import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useFileUpload } from '@/hooks/use-file-upload';
import {
  ACCEPTED_IMAGE_FILE_TYPES,
  IMAGE_MIMETYPES,
  MAX_FILES_ALLOWED_IMAGE_GEN,
} from '@/hooks/use-file-upload/use-file-upload.constants';
import { useProItem } from '@/hooks/use-pro-item';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { useRedirectHandler } from '@/hooks/use-redirect-handler';
import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';
import { useUserStoreContext } from '@/stores/user-store';

interface UseImageGenPromptBoxParams {
  isInspirations: boolean;
}

interface UseImageGenPromptBoxReturn {
  generatingResponse: boolean;
  prompt: string;
  disabled: boolean;
  formHook: UseFormReturn<PromptBoxSchemaType>;
  onSubmit: SubmitHandler<PromptBoxSchemaType>;
  imageGenPresetsData: ImageGenPresets[];
  openFilePicker: () => void;
  files?: ChatFileContent[];
  removeFile: (fileId: string) => void;
  onFilePaste: (e: ClipboardEvent) => void;
  uploadingFiles: UploadingFiles;
  formRef: RefObject<HTMLDivElement | null>;
}

/**
 * Hook to handle the prompt box state and file picker
 * @returns {UseImageGenPromptBoxReturn} The prompt box state and handlers
 */
export const useImageGenPromptBox = ({
  isInspirations,
}: UseImageGenPromptBoxParams): UseImageGenPromptBoxReturn => {
  const { checkProAccessRequirement } = useProItem();
  const { imageGenModels, imageGenAspectRatios, imageGenPresets } =
    useRemoteConfigStoreContext(
      useShallow((state) => ({
        imageGenModels: state.imageGenModels,
        imageGenAspectRatios: state.imageGenAspectRatios,
        imageGenPresets: state.imageGenPresets,
      }))
    );
  const isClient = useIsClient();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamModel = searchParams.get(IMAGE_GEN_SEARCH_PARAMS.MODEL);
  const searchParamAspectRatio = searchParams.get(
    IMAGE_GEN_SEARCH_PARAMS.ASPECT_RATIO
  );
  const openDialog = useDialogStore((state) => state.openDialog);

  const openLimitModal = useCallback(
    () => openDialog(DialogName.DAILY_LIMIT),
    [openDialog]
  );

  const user = useUserStoreContext((state) => state.user);
  const { activePlanName } = useUserSubscriptionInfo();

  const { hasReachedLimit } = usePromptLimits();
  const { sendImageBatchMessage, loading, chatId, formRef } =
    useImageGenContext();
  const { setCurrentImageGenModel, setCurrentAspectRatio, currentAspectRatio } =
    useImageGenConfigContext();
  const { readCarryForward, clearCarryForward, setCarryForward } =
    useCarryForward();

  const { handleRedirect } = useRedirectHandler();

  const formHook = useImageGenerationFormContext();
  const isLandingPage = useMemo(() => isLandingPageRoute(pathname), [pathname]);
  const prompt = useWatch({
    control: formHook.control,
    name: PromptBoxSchemaKeys.PROMPT,
    defaultValue: '',
  });

  const formFiles = useWatch({
    name: PromptBoxSchemaKeys.FILES,
    control: formHook.control,
    defaultValue: [],
  });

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

      formHook.setValue(PromptBoxSchemaKeys.FILES, parsedFiles);
    },
    [formHook]
  );

  const shouldAllowFileUpload = useMemo(
    () => !checkProAccessRequirement({ isPro: true }) && !isLandingPage,
    [checkProAccessRequirement, isLandingPage]
  );

  const {
    openFilePicker,
    removeFile,
    onFilePaste,
    uploadingFiles,
    removeAllFiles,
    setFiles,
  } = useFileUpload({
    id: chatId,
    shouldAllowFileUpload,
    onFilesUpdated: handleFileUpload,
    dropzoneEnabled: true,
    acceptedMimeTypes: IMAGE_MIMETYPES,
    acceptedFileTypes: ACCEPTED_IMAGE_FILE_TYPES,
    maxFilesAllowed: MAX_FILES_ALLOWED_IMAGE_GEN,
  });

  const handleLimitReach = () => {
    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
      SUBSCRIPTION_POPUP_TRIGGERS.IMAGE_GENERATION_LIMIT
    );
    sessionStorage.setItem(
      SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER,
      SUBSCRIPTION_POPUP_TRIGGERS.IMAGE_GENERATION_LIMIT
    );
    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
      AtcCtaSource.INSUFFICIENT_CREDITS
    );
    openLimitModal();
  };

  const onSubmit: SubmitHandler<PromptBoxSchemaType> = async (data) => {
    if (!prompt || loading || uploadingFiles.files.length) return;

    if (isLandingPage) {
      setCarryForward({
        prompt: data.prompt,
        files: data.files,
        feature: FeatureList.IMAGE_GENERATION,
      });
      handleRedirect({
        baseRedirectUrl: ABSOLUTE_ROUTES.IMAGE,
        redirectSearchParams: {
          [IMAGE_GEN_SEARCH_PARAMS.ASPECT_RATIO]: currentAspectRatio.value,
          [SEARCH_PARAM_KEYS.SHOULD_CARRY_FORWARD]: 'true',
        },
        redirectWithAuth: true,
      });
      return;
    }

    if (
      activePlanName === SubscriptionProductType.PRO &&
      hasReachedLimit(APIEndpointsEnum.IMAGE_GENERATE)
    ) {
      toast.warning(
        'Insufficient tokens. Upgrade your plan or purchase tokens via top-up.'
      );
    }
    if (user && hasReachedLimit(APIEndpointsEnum.IMAGE_GENERATE)) {
      handleLimitReach();
      return;
    }

    if (!isInspirations)
      localStorage.removeItem(LOCAL_STORAGE_KEYS.IMAGE_GEN_EDIT_IMAGE_IN_CHAT);

    formHook.reset();
    removeAllFiles();

    await sendImageBatchMessage({ prompt: data.prompt, files: data.files });
  };

  // effect to initialize the chat with the carry forward data
  useEffect(() => {
    const carryForwardData = readCarryForward();

    let modelToUse;
    let aspectRatioToUse;

    if (searchParamModel) {
      const validParamModel = imageGenModels.findLast(
        (item) => item.value === Number(searchParamModel)
      );
      if (validParamModel) {
        if (!checkProAccessRequirement({ isPro: validParamModel?.isPro })) {
          setCurrentImageGenModel(validParamModel);
          modelToUse = validParamModel;
        }
      }
    }

    if (searchParamAspectRatio) {
      const validParamAspectRatio = imageGenAspectRatios.find(
        (item) => item.value === searchParamAspectRatio
      );
      if (validParamAspectRatio) {
        setCurrentAspectRatio(validParamAspectRatio);
        aspectRatioToUse = validParamAspectRatio;
      }
    }

    if (!user) return;

    if (
      !isClient ||
      !carryForwardData?.prompt ||
      carryForwardData?.feature !== FeatureList.IMAGE_GENERATION ||
      uploadingFiles.files.length ||
      loading
    )
      return;

    if (hasReachedLimit(APIEndpointsEnum.IMAGE_GENERATE)) {
      handleLimitReach();
      return;
    }

    const url = new URL(window.location.href);
    url.searchParams.delete(IMAGE_GEN_SEARCH_PARAMS.MODEL);
    url.searchParams.delete(IMAGE_GEN_SEARCH_PARAMS.ASPECT_RATIO);
    router.replace(url.pathname + url.search);

    if (carryForwardData?.shouldNotRun) {
      if (carryForwardData.prompt) {
        formHook.setValue(PromptBoxSchemaKeys.PROMPT, carryForwardData.prompt);
      }

      if (carryForwardData.files && carryForwardData.files.length) {
        formHook.setValue(PromptBoxSchemaKeys.FILES, carryForwardData.files);
      }

      clearCarryForward();
      return;
    }

    if (carryForwardData?.files && carryForwardData.files.length) {
      sendImageBatchMessage({
        prompt: carryForwardData.prompt,
        files: carryForwardData.files,
        model: modelToUse,
        aspectRatio: aspectRatioToUse,
      });
    } else {
      sendImageBatchMessage({
        prompt: carryForwardData.prompt,
        model: modelToUse,
        aspectRatio: aspectRatioToUse,
      });
    }

    clearCarryForward();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParamModel, isClient, searchParamAspectRatio]);

  useEffect(() => {
    removeAllFiles();
    formHook.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (formFiles?.length) {
      setFiles(() =>
        formFiles.map((file) => ({
          id: file.id,
          name: file.name,
          type: file.mimetype,
          url: file.file_url.url,
        }))
      );
    }
  }, [setFiles, formFiles]);

  return {
    formHook,
    generatingResponse: loading,
    prompt,
    disabled: !prompt || !!uploadingFiles.files.length || loading,
    onSubmit,
    imageGenPresetsData: imageGenPresets,
    openFilePicker,
    files: formFiles,
    removeFile,
    onFilePaste,
    uploadingFiles,
    formRef,
  };
};
