import type {
  ModelItemClickHandlerParams,
  UseModelSelectionParams,
} from './model-selection.types';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { SubscriptionProductType } from '@repo/types/subscription';
import { usePathname } from 'next/navigation';
import { useQueryState } from 'nuqs';

import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useImageGenConfigContext } from '@/contexts/image-generation/image-gen-config-context';
import { useIsTablet } from '@/hooks/media-query';
import { useProItem } from '@/hooks/use-pro-item';
import { useTriggerAuthIfNoUser } from '@/hooks/use-trigger-auth';
import { useUtmModel } from '@/hooks/use-utm-model';

import { createModelNameForEvent } from '@/utils/analytic-events/model';

export const useModelSelection = ({
  valueChangeHandler,
  setIsOpen,
}: UseModelSelectionParams) => {
  const isBelowTablet = !useIsTablet();

  const [utmModel, setUtmModel] = useQueryState(SEARCH_PARAM_KEYS.UTM_MODEL);
  const { imageGenModels, imageGenCustomDashboardConfig } =
    useRemoteConfigStoreContext(
      useShallow((state) => ({
        imageGenModels: state.imageGenModels,
        imageGenCustomDashboardConfig: state.imageGenCustomDashboardConfig,
      }))
    );
  const triggerAuthIfNoUser = useTriggerAuthIfNoUser();
  const { setCurrentModel } = useChatConfigContext();
  const { setCurrentImageGenModel } = useImageGenConfigContext();
  const { checkProAccessRequirement, activePlanName } = useProItem();
  const openDialog = useDialogStore((state) => state.openDialog);

  const openBasicToStandardModal = useCallback(
    () => openDialog(DialogName.BASIC_TO_STANDARD_MODAL),
    [openDialog]
  );
  const openProModal = useCallback(
    () => openDialog(DialogName.PRO_MODAL),
    [openDialog]
  );
  const { isUtmModelFlow } = useUtmModel();
  const pathname = usePathname();

  const setCurrentModelHandler = useCallback(
    (name: string) => {
      switch (true) {
        case pathname.includes(ABSOLUTE_ROUTES.IMAGE): {
          setCurrentImageGenModel(
            imageGenModels.findLast((m) => m.name === name)!
          );
          break;
        }
        default:
          setCurrentModel(name);
      }
    },
    [pathname, setCurrentImageGenModel, setCurrentModel, imageGenModels]
  );

  const modelItemClickHandler = ({
    event,
    isPro,
    name,
    model,
    styleId,
    utmParam,
  }: ModelItemClickHandlerParams) => {
    event.preventDefault();
    if (checkProAccessRequirement({ isPro, isModelSelection: true })) {
      const modelNameForEvent = createModelNameForEvent(name);
      triggerAuthIfNoUser(modelNameForEvent);

      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        modelNameForEvent
      );

      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.MODEL_NAME,
        modelNameForEvent
      );

      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
        AtcCtaSource.PRO_MODELS
      );

      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.AUTH_TRIGGER,
        modelNameForEvent
      );

      if (activePlanName === SubscriptionProductType.STARTER) {
        openBasicToStandardModal();

        setIsOpen(false);

        return;
      }

      openProModal();
    } else if (valueChangeHandler != null) valueChangeHandler(model);
    else {
      if (isUtmModelFlow) {
        switch (true) {
          case pathname.includes(ABSOLUTE_ROUTES.IMAGE):
            {
              const imageGenCustomDashboardConfigForUtmModel =
                imageGenCustomDashboardConfig.findLast(
                  (config) => config.styleId === styleId
                )!;
              const variation = utmModel?.includes('a_') ? 'a_' : 'b_';
              setUtmModel(
                `${variation}${imageGenCustomDashboardConfigForUtmModel.utm_model}`
              );
            }
            break;

          default: {
            if (utmModel !== utmParam) {
              setUtmModel(utmParam ?? model);
            }
          }
        }
      }

      setCurrentModelHandler(name);
    }
    setIsOpen(false);
  };

  return {
    isBelowTablet,
    modelItemClickHandler,
  };
};
