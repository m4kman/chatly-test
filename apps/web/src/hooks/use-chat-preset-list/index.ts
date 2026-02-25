import type { ChatPresetEnum } from '@repo/constants/chat-presets';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { CHAT_PRESET_TO_EVENT_PRESET_MAP } from '@repo/constants/analytic-events/presets';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { useCallback } from 'react';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';

import { useProItem } from '@/hooks/use-pro-item';
import { useTriggerAuthIfNoUser } from '@/hooks/use-trigger-auth';
import { useUtmModel } from '../use-utm-model';

export const useChatPresetsList = () => {
  const { setCurrentPromptPreset, currentModelInfo } = useChatConfigContext();
  const triggerAuthIfNoUser = useTriggerAuthIfNoUser();
  // ! see if this can be removed
  const promptPresets = useRemoteConfigStoreContext(
    (state) => state.promptPresets
  );
  const { checkProAccessRequirement } = useProItem();
  const openDialog = useDialogStore((state) => state.openDialog);
  const openProModal = useCallback(() => {
    openDialog(DialogName.PRO_MODAL);
  }, [openDialog]);
  const { isSubscriptionActive } = useUserSubscriptionInfo();
  const { isUtmModelFlow } = useUtmModel();

  const presetItemClickHandler = (
    presetName: ChatPresetEnum,
    isPro: boolean | undefined
  ) => {
    const eventPresetName = CHAT_PRESET_TO_EVENT_PRESET_MAP[presetName];

    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.AUTH_TRIGGER,
      eventPresetName
    );

    if (checkProAccessRequirement({ isPro })) {
      triggerAuthIfNoUser();

      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        eventPresetName
      );

      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
        AtcCtaSource.PRESET
      );
      openProModal();
      return;
    }
    setCurrentPromptPreset(presetName);
  };

  return {
    promptPresets:
      isUtmModelFlow && !isSubscriptionActive
        ? currentModelInfo.presets
        : promptPresets,
    presetItemClickHandler,
    checkProAccessRequirement,
  };
};
