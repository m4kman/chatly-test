import type { FileButtonProps } from './file-button.types';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { getCurrentFeature, isLandingPageRoute } from '@repo/utils/url';
import { usePathname, useRouter } from 'next/navigation';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { IMAGE_GEN_SEARCH_PARAMS } from '@/constants/image-generation';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useImageGenConfigContext } from '@/contexts/image-generation/image-gen-config-context';
import { usePromptBoxRecorder } from '@/contexts/prompt-box-recorder';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useCurrentPageRedirectUrl } from '@/hooks/use-current-page-redirect-url';
import { useRedirectHandler } from '@/hooks/use-redirect-handler';
import { useUtmModel } from '@/hooks/use-utm-model';

import { useUserStoreContext } from '@/stores/user-store';
import {
  ATTACHMENT_FEATURE_COMING_SOON,
  FILE_UPLOAD_FREE_USER_RESTRICTION,
} from './file-button.constants';

export const useFileButton = ({
  openFilePicker,
  currentPromptPreset,
  prompt,
  files,
  loading,
}: FileButtonProps) => {
  const [shouldShowAnimation, setShouldShowAnimation] = useState(false);
  const [openDisabledTooltip, setOpenDisabledTooltip] = useState(false);
  const { handleRedirect } = useRedirectHandler();
  const { isUtmModelFlow } = useUtmModel();
  const { storePromptPresets, presetFileButtonTooltipContent } =
    useRemoteConfigStoreContext(
      useShallow((state) => ({
        storePromptPresets: state.promptPresets,
        presetFileButtonTooltipContent: state.presetsTooltipContent.fileButton,
      }))
    );

  const pathname = usePathname();

  const { getRedirectUrl } = useCurrentPageRedirectUrl();
  const { currentAspectRatio } = useImageGenConfigContext();

  const router = useRouter();

  const { setCarryForward } = useCarryForward();
  const { isRecording, isProcessing } = usePromptBoxRecorder();

  const tooltipContent = useMemo(() => {
    switch (true) {
      case pathname.includes(ABSOLUTE_ROUTES.IMAGE):
        return 'Add reference images';
      default:
        return presetFileButtonTooltipContent;
    }
  }, [pathname, presetFileButtonTooltipContent]);

  const {
    currentModelInfo: {
      shouldDisableFileUpload: shouldDisableFileUploadForModel,
      presets,
    },
  } = useChatConfigContext();

  const user = useUserStoreContext((state) => state.user);

  const { isSubscriptionActive } = useUserSubscriptionInfo();
  const isFreeUser = !!user && !isSubscriptionActive;
  const isDocsGeneration = useMemo(
    () => getCurrentFeature(pathname) === FeatureList.AI_DOCS,
    [pathname]
  );

  const openDialog = useDialogStore((state) => state.openDialog);

  const openProModal = useCallback(() => {
    openDialog(DialogName.PRO_MODAL);
  }, [openDialog]);

  const promptPresets = isUtmModelFlow ? presets : storePromptPresets;

  useEffect(() => {
    if (currentPromptPreset)
      setShouldShowAnimation(
        promptPresets[currentPromptPreset].showTooltip?.fileButton ?? false
      );
    else setShouldShowAnimation(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPromptPreset]);

  useEffect(() => {
    if (
      (currentPromptPreset &&
        prompt !== promptPresets[currentPromptPreset].promptText) ||
      files.length ||
      loading
    ) {
      setShouldShowAnimation(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prompt, files, loading]);

  const handleAttachFileClick = () => {
    if (
      isLandingPageRoute(pathname) &&
      pathname.includes(ABSOLUTE_ROUTES.AI_IMAGE_GENERATOR)
    ) {
      setCarryForward({
        prompt,
        feature: FeatureList.IMAGE_GENERATION,
        shouldNotRun: true,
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

    if (!user && !isUtmModelFlow) {
      setCarryForward({
        prompt,
        feature: getCurrentFeature(pathname),
      });
      router.push(`${ABSOLUTE_ROUTES.AUTH}?redirect=${getRedirectUrl()}`);
      return;
    }

    if (isFreeUser && !isDocsGeneration) {
      openProModal();
      return;
    }

    setOpenDisabledTooltip(false);
    openFilePicker();
  };

  const fileButtonTooltipContent = useMemo(() => {
    if (shouldDisableFileUploadForModel) return ATTACHMENT_FEATURE_COMING_SOON;
    if (isFreeUser && !isDocsGeneration)
      return FILE_UPLOAD_FREE_USER_RESTRICTION;
    return tooltipContent;
  }, [
    shouldDisableFileUploadForModel,
    isFreeUser,
    isDocsGeneration,
    tooltipContent,
  ]);

  return {
    shouldShowAnimation,
    openDisabledTooltip,
    setOpenDisabledTooltip,
    fileButtonTooltipContent,
    shouldDisableFileUploadForModel,
    disabled: shouldDisableFileUploadForModel || isRecording || isProcessing,
    tooltipOnOpenChange: (open: boolean) => {
      if (shouldDisableFileUploadForModel) setOpenDisabledTooltip(open);
    },
    handleAttachFileClick,
  };
};
