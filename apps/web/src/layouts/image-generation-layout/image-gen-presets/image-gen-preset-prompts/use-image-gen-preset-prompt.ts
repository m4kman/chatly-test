import type { ImageGenPresetsItem } from '@repo/types/remote-config';
import type { Dispatch, RefObject, SetStateAction } from 'react';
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
import { useFileUploadStore } from '@repo/stores/file-upload-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { getURLWithParams, isLandingPageRoute } from '@repo/utils/url';
import { usePathname, useRouter } from 'next/navigation';
import { useQueryState } from 'nuqs';
import { useCallback, useMemo, useRef } from 'react';
import { useOnClickOutside } from 'usehooks-ts';

import { useShallow } from 'zustand/react/shallow';
import { APIEndpointsEnum } from '@/constants/api-constants';
import { IMAGE_GEN_SEARCH_PARAMS } from '@/constants/image-generation';
import { useImageGenerationFormContext } from '@/contexts/image-generation-form-context';
import { useImageGenConfigContext } from '@/contexts/image-generation/image-gen-config-context';
import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useCurrentPageModels } from '@/hooks/use-current-page-models';
import { useProItem } from '@/hooks/use-pro-item';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { useRedirectHandler } from '@/hooks/use-redirect-handler';
import { useUtmModel } from '@/hooks/use-utm-model';

import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';
import { useUserStoreContext } from '@/stores/user-store';
import { useImageGenPresets } from '../use-image-gen-presets';

interface ImageGenPresetPromptsProps {
  selectedIndex: number | null;
  setSelectedIndex: Dispatch<SetStateAction<number | null>>;
}

export const useImageGenPresetPrompt = ({
  selectedIndex,
  setSelectedIndex,
}: ImageGenPresetPromptsProps) => {
  const { sendImageBatchMessage } = useImageGenContext();
  const { isUtmModelFlow } = useUtmModel();
  const user = useUserStoreContext((state) => state.user);
  const router = useRouter();
  const pathname = usePathname();
  const [, setCategory] = useQueryState('category');
  const { imageGenCustomDashboardConfig, imageGenModels } =
    useRemoteConfigStoreContext(
      useShallow((state) => ({
        imageGenCustomDashboardConfig: state.imageGenCustomDashboardConfig,
        imageGenModels: state.imageGenModels,
      }))
    );

  const { filteredImageGenPresets } = useImageGenPresets();

  const isUploading = useFileUploadStore((state) => state.isFileUploading);
  const formHook = useImageGenerationFormContext();
  const isLandingPage = useMemo(() => isLandingPageRoute(pathname), [pathname]);

  const { setCarryForward } = useCarryForward();
  const { handleRedirect } = useRedirectHandler();

  const { setCurrentImageGenModel, currentAspectRatio } =
    useImageGenConfigContext();

  const openDialog = useDialogStore((state) => state.openDialog);

  const openLimitModal = useCallback(
    () => openDialog(DialogName.DAILY_LIMIT),
    [openDialog]
  );

  const { currentModelInfo } = useCurrentPageModels();

  const { hasReachedLimit } = usePromptLimits();

  const presetsContainerRef = useRef<HTMLDivElement>(null);
  const categoryContainerRef = useRef<HTMLDivElement>(null);

  const { checkProAccessRequirement } = useProItem();

  useOnClickOutside(
    [presetsContainerRef, categoryContainerRef] as RefObject<HTMLDivElement>[],
    () => setSelectedIndex(null)
  );

  const preset = isUtmModelFlow
    ? imageGenCustomDashboardConfig.find(
        (config) =>
          config.styleId ===
          ('styleId' in currentModelInfo ? currentModelInfo.styleId : '')
      )?.presetList.presets[selectedIndex ?? 0]
    : filteredImageGenPresets[selectedIndex ?? 0];

  const handleExploreExamplesAndInspirations = () => {
    setCategory(preset?.label ?? '');
    setSelectedIndex(null);
  };

  const handlePresetPromptClick = (item: ImageGenPresetsItem) => {
    if (isUploading) {
      return;
    }

    const selectedModel = imageGenModels.findLast(
      (model) => model.styleId === item.model
    )!;

    if (isLandingPage) {
      setCarryForward({
        prompt: item.prompt,
        feature: FeatureList.IMAGE_GENERATION,
      });

      handleRedirect({
        baseRedirectUrl: ABSOLUTE_ROUTES.IMAGE,
        redirectSearchParams: {
          [IMAGE_GEN_SEARCH_PARAMS.ASPECT_RATIO]: currentAspectRatio.value,
          [IMAGE_GEN_SEARCH_PARAMS.MODEL]: selectedModel.styleId,
          [SEARCH_PARAM_KEYS.SHOULD_CARRY_FORWARD]: 'true',
        },
        redirectWithAuth: true,
      });
      return;
    }

    if (user && !hasReachedLimit(APIEndpointsEnum.IMAGE_GENERATE)) {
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
      return;
    }

    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_PRESET_USED,
      preset?.label ?? ''
    );

    localStorage.removeItem(LOCAL_STORAGE_KEYS.IMAGE_GEN_EDIT_IMAGE_IN_CHAT);

    setCurrentImageGenModel(selectedModel);

    sendImageBatchMessage({
      prompt: item.prompt,
      model: selectedModel,
      files: formHook.getValues(PromptBoxSchemaKeys.FILES),
    });
  };

  const handlePresetClick = (isPro: boolean, index: number) => {
    if (checkProAccessRequirement({ isPro })) {
      if (!user) {
        const redirectURL = new URL(
          ABSOLUTE_ROUTES.IMAGE,
          window.location.origin
        );
        router.push(
          getURLWithParams(ABSOLUTE_ROUTES.AUTH, {
            [SEARCH_PARAM_KEYS.REDIRECT]: redirectURL.href,
          })
        );
        return;
      }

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
        AtcCtaSource.PRESET
      );

      openLimitModal();
      return;
    }

    setSelectedIndex(index);
  };

  return {
    handleExploreExamplesAndInspirations,
    handlePresetPromptClick,
    presetsContainerRef,
    preset,
    categoryContainerRef,
    handlePresetClick,
    checkProAccessRequirement,
  };
};
