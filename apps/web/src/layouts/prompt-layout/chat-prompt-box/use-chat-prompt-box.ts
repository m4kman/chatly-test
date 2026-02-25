import type { ChatPresetEnum } from '@repo/constants/chat-presets';
import type { SubmitHandler, UseFormReturn } from 'react-hook-form';
import type { ImperativeFilePickerReturnTypes } from 'use-file-picker/types';
import type {
  UploadedFile,
  UploadingFiles,
} from '@/hooks/use-file-upload/use-file-upload.types';
import type { PromptBoxSchemaType } from '@/schemas/prompt-box';
import type { ChatFileContent } from '@/types/chat';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_TRIGGERS } from '@repo/constants/analytic-events/subscription-popup-trigger';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { FILE_UPLOAD_UNSUPPORTED } from '@repo/constants/toast-text';
import { clientEnv } from '@repo/env/client';
import { useCaptchaStore } from '@repo/stores/captcha-store';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { cn } from '@repo/ui/cn';
import { isFileTypeImage } from '@repo/utils/file';

import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useWatch } from 'react-hook-form';
import { useIsClient } from 'usehooks-ts';
import { useShallow } from 'zustand/react/shallow';
import { useSidebar } from '@/components/sidebar';
import { toast } from '@/components/toast';
import { APIEndpointsEnum } from '@/constants/api-constants';
import { CHAT_SEARCH_PARAMS } from '@/constants/chat';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useChatContext } from '@/contexts/chat-context';
import { useChatFormContext } from '@/contexts/chat-form-context';
import { useChatHistoryContext } from '@/contexts/chat-history-context';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useFileUpload } from '@/hooks/use-file-upload';
import { useProItem } from '@/hooks/use-pro-item';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { usePromptPersistence } from '@/hooks/use-prompt-persistence';
import { useUtmModel } from '@/hooks/use-utm-model';
import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';
import { useUserStoreContext } from '@/stores/user-store';

type UseChatPromptBoxReturnType = Pick<
  ImperativeFilePickerReturnTypes<string>,
  'openFilePicker'
> & {
  uploadingFiles: UploadingFiles;
  generatingResponse: boolean;
  prompt: string;
  files: ChatFileContent[] | undefined;
  disabled: boolean;
  formHook: UseFormReturn<PromptBoxSchemaType>;
  removeFile: (id: string) => void;
  onSubmit: SubmitHandler<PromptBoxSchemaType>;
  stopMessage: () => void;
  onFilePaste: (e: ClipboardEvent) => void;
  currentPromptPreset: ChatPresetEnum | null;
  shouldShowTooltipAnimation: boolean;
  promptBoxPresetTooltipContent: string;
  showSingleLinePromptBox: boolean;
  allowFileUpload: boolean;
  isWebSearch: boolean;
};

interface UseChatPromptBoxParams {
  isLandingPage?: boolean;
}

/**
 * Hook to handle the prompt box state and file picker
 * @returns {UseChatPromptBoxReturnType} The prompt box state and handlers
 */
export const useChatPromptBox = ({
  isLandingPage = false,
}: UseChatPromptBoxParams): UseChatPromptBoxReturnType => {
  const previousIdRef = useRef<string | undefined>(undefined);
  const {
    id,
    loading: generatingResponse,
    messages,
    sendMessage,
    stopMessage,
    error,
    isWebSearch,
  } = useChatContext();
  const {
    setCurrentModel,
    currentPromptPreset,
    setCurrentPromptPreset,
    isLandingPageChat,
    isModelPageChat,
    currentModelInfo: { shouldDisableFileUpload, presets },
  } = useChatConfigContext();
  const captchaAction = useCaptchaStore((state) => state.captchaAction);

  const user = useUserStoreContext((state) => state.user);

  const { readCarryForward, clearCarryForward } = useCarryForward();

  const isClient = useIsClient();
  const { isSidebarOpen } = useSidebar();

  const { isUtmModelFlow } = useUtmModel();

  const { checkProAccessRequirement } = useProItem();

  const isOnSeoPage = isLandingPage || isLandingPageChat || isModelPageChat;

  const shouldAllowFileUpload =
    !shouldDisableFileUpload &&
    !checkProAccessRequirement({ isPro: true }) &&
    !isOnSeoPage;

  const { storePromptPresets, promptBoxPresetTooltipContent } =
    useRemoteConfigStoreContext(
      useShallow((state) => ({
        storePromptPresets: state.promptPresets,
        promptBoxPresetTooltipContent: state.presetsTooltipContent.promptBox,
      }))
    );

  const promptPresets = isUtmModelFlow ? presets : storePromptPresets;

  const [shouldShowTooltipAnimation, setShouldShowTooltipAnimation] =
    useState(false);

  const { hasReachedLimit } = usePromptLimits();

  const hasConsumedCredits = hasReachedLimit(
    APIEndpointsEnum.AGENT_COMPLETIONS
  );

  const openDialog = useDialogStore((state) => state.openDialog);
  const openLimitModal = useCallback(() => {
    openDialog(DialogName.DAILY_LIMIT);
  }, [openDialog]);

  const searchParams = useSearchParams();

  const searchParamModel = searchParams.get(CHAT_SEARCH_PARAMS.MODEL);

  const formHook = useChatFormContext();
  const { chatHistory } = useChatHistoryContext();

  const isChatInHistory = useMemo(() => {
    return chatHistory.some((chat) => chat.chat_id === id);
  }, [chatHistory, id]);

  const isNewChat = messages.length === 0 && !isChatInHistory;

  const { clearPersistenceDraft } = usePromptPersistence({
    scope: FeatureList.AI_CHAT,
    chatId: id ?? undefined,
    isNewChat,
    formHook,
    enabled: isClient,
  });

  const handleFilesUpdated = useCallback(
    (files: UploadedFile[]) => {
      const parsedFiles = files.map<ChatFileContent>((file) => {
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

      formHook.setFocus(PromptBoxSchemaKeys.PROMPT);
    },
    [formHook]
  );

  const {
    openFilePicker,
    removeFile,
    removeAllFiles,
    onFilePaste,
    uploadingFiles,
  } = useFileUpload({
    id,
    onFilesUpdated: handleFilesUpdated,
    dropzoneEnabled: !shouldDisableFileUpload && !isOnSeoPage,
    shouldAllowFileUpload,
    isLandingPage: isOnSeoPage,
  });

  const prompt = useWatch({
    name: PromptBoxSchemaKeys.PROMPT,
    control: formHook.control,
    defaultValue: '',
  });
  const files = useWatch({
    name: PromptBoxSchemaKeys.FILES,
    control: formHook.control,
    defaultValue: [],
  });

  const disabled =
    uploadingFiles?.files.length !== 0 ||
    (files?.length === 0 && prompt === '') ||
    !!error;

  const onSubmit: SubmitHandler<PromptBoxSchemaType> = async (data) => {
    if (disabled || generatingResponse) return;

    if (isLandingPageChat) {
      formHook.reset();
      removeAllFiles();
      if (clientEnv.NEXT_PUBLIC_IS_PRODUCTION_DEPLOYMENT) {
        captchaAction(async () => {
          await sendMessage(data.prompt, data.files);
          clearPersistenceDraft();
        });
        return;
      }

      await sendMessage(data.prompt, data.files);
      clearPersistenceDraft();
      return;
    }

    if (hasConsumedCredits) {
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        SUBSCRIPTION_POPUP_TRIGGERS.DAILY_LIMIT
      );
      openLimitModal();
      return;
    }

    if (shouldDisableFileUpload && data.files?.length) {
      toast.error(FILE_UPLOAD_UNSUPPORTED, {
        className: cn(
          'laptop:whitespace-nowrap w-full max-w-[424px] px-4 py-3 laptop:max-w-[613px] tablet:ml-(--sidebar-collapsed-width) text-label-sm [&>svg]:size-5',
          {
            'tablet:ml-(--sidebar-expanded-width)': isSidebarOpen,
          }
        ),
      });
      return;
    }

    formHook.reset();
    removeAllFiles();

    await sendMessage(data.prompt, data.files);
    clearPersistenceDraft();
  };

  // Reset form only when switching between different chats, not on initial mount
  useEffect(() => {
    if (id && previousIdRef.current && previousIdRef.current !== id) {
      removeAllFiles();
      formHook.reset();
    }
    previousIdRef.current = id ?? undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    if (hasConsumedCredits && !generatingResponse && messages.length) {
      timeoutId = setTimeout(() => {
        sessionStorage.setItem(
          ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
          AtcCtaSource.DAILY_LIMIT
        );
        openLimitModal();
      }, 2000);
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generatingResponse, hasConsumedCredits]);

  // effect to initialize the chat with the carry forward data
  useEffect(() => {
    const carryForwardData = readCarryForward();

    if (
      !isClient ||
      !carryForwardData?.prompt ||
      carryForwardData?.feature !== FeatureList.AI_CHAT
    )
      return;

    if (!user) {
      formHook.setValue(PromptBoxSchemaKeys.PROMPT, carryForwardData.prompt);
      formHook.setValue(PromptBoxSchemaKeys.FILES, carryForwardData.files);
      return;
    }

    clearCarryForward();
    if (hasConsumedCredits) {
      openLimitModal();
      return;
    }

    if (searchParamModel) setCurrentModel(searchParamModel);

    if (carryForwardData?.files) {
      sendMessage(carryForwardData.prompt, carryForwardData.files);
    } else {
      sendMessage(carryForwardData.prompt);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClient, hasConsumedCredits]);

  useEffect(() => {
    if (currentPromptPreset) {
      if (prompt.length === 0) setCurrentPromptPreset(null);
      if (
        prompt !== promptPresets[currentPromptPreset].promptText ||
        files?.length ||
        uploadingFiles?.files.length
      )
        setShouldShowTooltipAnimation(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prompt, files, uploadingFiles]);

  useEffect(() => {
    if (currentPromptPreset) {
      formHook.setValue(
        PromptBoxSchemaKeys.PROMPT,
        promptPresets[currentPromptPreset].promptText
      );
      setShouldShowTooltipAnimation(
        promptPresets[currentPromptPreset]?.showTooltip?.promptBox ?? false
      );
    } else {
      if (messages.length) formHook.reset();
      setShouldShowTooltipAnimation(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPromptPreset]);

  // Reset form when navigating to a chat with no messages (new chat)
  // This doesn't reset on history hydration (messages going from 0 to N)
  useEffect(() => {
    if (messages.length === 0) {
      removeAllFiles();
      formHook.reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length]);

  return {
    formHook,
    generatingResponse,
    files,
    openFilePicker,
    uploadingFiles,
    prompt,
    disabled,
    removeFile,
    onSubmit,
    stopMessage,
    onFilePaste,
    currentPromptPreset,
    shouldShowTooltipAnimation,
    promptBoxPresetTooltipContent,
    showSingleLinePromptBox: messages.length > 0,
    allowFileUpload: !isOnSeoPage && !shouldDisableFileUpload,
    isWebSearch,
  };
};
