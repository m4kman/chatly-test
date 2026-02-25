import type { Model } from '@repo/types/remote-config';
import type { UserMessage } from '../../chat-messages-list.types';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { FILE_UPLOAD_UNSUPPORTED } from '@repo/constants/toast-text';
import { useCaptchaStore } from '@repo/stores/captcha-store';
import { useDialogStore } from '@repo/stores/dialog-store';
import { cn } from '@repo/ui/cn';
import { getCurrentFeature } from '@repo/utils/url';
import { usePathname } from 'next/navigation';
import { useCallback } from 'react';
import { useSidebar } from '@/components/sidebar';
import { toast } from '@/components/toast';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useExportAnalytics } from '@/hooks/analytics/use-export-analytics';
import { ExportTrigger } from '@/hooks/analytics/use-export-analytics.constants';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useCopyWithState } from '@/hooks/use-copy-with-state';

import { useTextToSpeech } from '@/hooks/use-text-to-speech';

export const useMessageFooter = (
  id: string,
  userMessageContainsFiles: boolean,
  model: string,
  regenerateMessage: (id: string, model: Model) => void,
  isWebSearch: boolean,
  feature: FeatureList,
  userMessage: UserMessage,
  content: string
) => {
  const { setCurrentModel, isModelPageChat, isLandingPageChat, getModelInfo } =
    useChatConfigContext();
  const { isSidebarOpen } = useSidebar();
  const captchaAction = useCaptchaStore((state) => state.captchaAction);

  const { isSubscriptionActive } = useUserSubscriptionInfo();
  const openDialog = useDialogStore((state) => state.openDialog);

  const openProModal = useCallback(() => {
    openDialog(DialogName.PRO_MODAL);
  }, [openDialog]);

  const { isLoading, isPlaying, play, stop } = useTextToSpeech({ content });

  const pathname = usePathname();

  const { showCopied, handleCopy } = useCopyWithState();

  const { getPromptAndFileTypes, trackExport } = useExportAnalytics();

  const handleCopyWrapper = useCallback(
    (text: string) => {
      handleCopy(text);
      const { promptText, uploadFileTypes } =
        getPromptAndFileTypes(userMessage);
      trackExport({
        feature,
        trigger: ExportTrigger.COPY_BUTTON,
        prompt_text: promptText,
        upload_file_type: uploadFileTypes,
      });
    },
    [handleCopy, getPromptAndFileTypes, trackExport, feature, userMessage]
  );

  const handleVolumePlayClick = useCallback(() => {
    if (!isSubscriptionActive) {
      openProModal();
    } else {
      play();
    }
  }, [openProModal, play, isSubscriptionActive]);

  const handleRegenerate = async (value: string) => {
    const currentModel = getModelInfo(value);
    if (currentModel.shouldDisableFileUpload && userMessageContainsFiles) {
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
    setCurrentModel(currentModel.name);
    if (isLandingPageChat) {
      captchaAction(() => regenerateMessage(id, currentModel));
    } else if (pathname.includes(ABSOLUTE_ROUTES.SEARCH_ENGINE)) {
      regenerateMessage(id, currentModel);
    } else {
      regenerateMessage(id, currentModel);
    }
  };

  return {
    handleRegenerate,
    showCopied,
    handleCopy: handleCopyWrapper,
    showModelDropdown:
      !isModelPageChat && feature === FeatureList.AI_CHAT && !isWebSearch,
    activeModel: getModelInfo(model),
    shouldShowFeedback: !isLandingPageChat && !isModelPageChat,
    shouldShowTTS:
      getCurrentFeature(pathname) === FeatureList.AI_CHAT && !isLandingPageChat,
    isLoading,
    isPlaying,
    handleVolumePlayClick,
    stop,
  };
};
