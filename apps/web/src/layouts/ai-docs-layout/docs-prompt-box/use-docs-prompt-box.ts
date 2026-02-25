import type { SubmitHandler } from 'react-hook-form';
import type { UploadedFile } from '@/hooks/use-file-upload/use-file-upload.types';
import type { PromptBoxSchemaType } from '@/schemas/prompt-box';
import type { ChatFileContent } from '@/types/chat';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_TRIGGERS } from '@repo/constants/analytic-events/subscription-popup-trigger';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useDialogStore } from '@repo/stores/dialog-store';
import { isFileTypeImage } from '@repo/utils/file';
import { isLandingPageRoute } from '@repo/utils/url';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect } from 'react';
import { useWatch } from 'react-hook-form';
import { APIEndpointsEnum } from '@/constants/api-constants';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';
import { useDocsChatFormContext } from '@/contexts/docs-chat-form-context';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useFileUpload } from '@/hooks/use-file-upload';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { useRedirectHandler } from '@/hooks/use-redirect-handler';
import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';
import { useUserStoreContext } from '@/stores/user-store';

export const useDocsPromptBox = () => {
  const user = useUserStoreContext((state) => state.user);
  const {
    id,
    sendMessage,
    showSelectionInPromptBox,
    setShowSelectionInPromptBox,
    loading,
    stopMessage,
    messages,
    isChatMode,
  } = useDocsChatContext();
  const { getCurrentSelectionInfo } = useDocsEditorContext();
  const pathname = usePathname();
  const { hasReachedLimit } = usePromptLimits();

  const hasConsumedCredits = hasReachedLimit(APIEndpointsEnum.DOC_COMPLETIONS);

  const openDialog = useDialogStore((state) => state.openDialog);

  const openLimitModal = useCallback(
    () => openDialog(DialogName.DAILY_LIMIT),
    [openDialog]
  );

  const { setCarryForward } = useCarryForward();
  const { handleRedirect } = useRedirectHandler();

  const selectionText = getCurrentSelectionInfo()?.text ?? '';

  const formHook = useDocsChatFormContext();

  const handleFilesUpdated = (files: UploadedFile[]) => {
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

    if (!user)
      localStorage.setItem(
        LOCAL_STORAGE_KEYS.GUEST_UPLOADED_FILES,
        JSON.stringify(parsedFiles)
      );

    formHook.setValue(PromptBoxSchemaKeys.FILES, parsedFiles);

    // focus on prompt box after files update
    formHook.setFocus(PromptBoxSchemaKeys.PROMPT);

    localStorage.setItem(
      LOCAL_STORAGE_KEYS.TEMP_UPLOADED_FILES,
      JSON.stringify(parsedFiles)
    );
  };

  const {
    uploadingFiles,
    openFilePicker,
    removeFile,
    removeAllFiles,
    onFilePaste,
  } = useFileUpload({
    id,
    onFilesUpdated: handleFilesUpdated,
    dropzoneEnabled: true,
    shouldAllowFileUpload: true,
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
    uploadingFiles.files.length !== 0 || prompt === '' || loading;

  const onSubmit: SubmitHandler<PromptBoxSchemaType> = async (data) => {
    if (disabled) return;

    if (isLandingPageRoute(pathname)) {
      setCarryForward({
        prompt: data.prompt,
        files: data.files,
        feature: FeatureList.AI_DOCS,
        isChatMode,
      });
      handleRedirect({
        baseRedirectUrl: ABSOLUTE_ROUTES.DOCS,
        redirectSearchParams: {
          [SEARCH_PARAM_KEYS.SHOULD_CARRY_FORWARD]: 'true',
        },
        redirectWithAuth: true,
      });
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

    formHook.reset();
    removeAllFiles();
    setShowSelectionInPromptBox(false);
    await sendMessage({
      prompt: data.prompt,
      files: data.files ?? [],
      sendWithSelection: showSelectionInPromptBox,
    });
  };

  useEffect(() => {
    if (id) {
      removeAllFiles();
      formHook.reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    if (hasConsumedCredits && !loading && messages.length) {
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
  }, [loading, hasConsumedCredits]);

  useEffect(() => {
    if (showSelectionInPromptBox && !selectionText) {
      setShowSelectionInPromptBox(false);
    }
  }, [selectionText, setShowSelectionInPromptBox, showSelectionInPromptBox]);

  return {
    formHook,
    uploadingFiles,
    openFilePicker,
    removeFile,
    removeAllFiles,
    onFilePaste,
    stopMessage,
    loading,
    prompt,
    files,
    disabled,
    onSubmit,
    showSelectionInPromptBox,
    handleCloseReferencing: () => setShowSelectionInPromptBox(false),
    promptBoxSelectionText: selectionText,
  };
};
