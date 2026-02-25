import type { SubmitHandler } from 'react-hook-form';
import type { MiniAppFormSchemaType } from '@/contexts/mini-apps/mini-app-form-provider';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';

import { SUBSCRIPTION_POPUP_TRIGGERS } from '@repo/constants/analytic-events/subscription-popup-trigger';
import { DialogName } from '@repo/constants/dialogs';
import { ExtraFeaturesList } from '@repo/constants/features';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useEffect } from 'react';
import { useIsClient } from 'usehooks-ts';
import { APIEndpointsEnum } from '@/constants/api-constants';
import { useMiniAppFormContext } from '@/contexts/mini-apps/mini-app-form-provider';
import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { useUserStoreContext } from '@/stores/user-store';

export const useMiniAppFormSubmissionWrapper = () => {
  const { formHook } = useMiniAppFormContext();
  const isClient = useIsClient();
  const { hasReachedLimit } = usePromptLimits();
  const { systemPrompt } = useMiniAppContext();
  const { sendMessage } = useMiniAppContext();
  const user = useUserStoreContext((state) => state.user);

  const hasConsumedCredits = hasReachedLimit(APIEndpointsEnum.APPS_COMPLETIONS);

  const openLimitModal = useDialogStore(
    (state) => () => state.openDialog(DialogName.DAILY_LIMIT)
  );
  const { readCarryForward, clearCarryForward } = useCarryForward();

  const sanitizePrompt = (prompt: string, values: Record<string, unknown>) => {
    return prompt.replace(/\{(\w+)\}/g, (_, key) => {
      const value = values[key];
      return value != null ? String(value) : '';
    });
  };

  const onSubmit: SubmitHandler<MiniAppFormSchemaType> = async (data) => {
    const sanitizedPrompt = sanitizePrompt(systemPrompt, data);

    if (hasConsumedCredits) {
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        SUBSCRIPTION_POPUP_TRIGGERS.DAILY_LIMIT
      );
      openLimitModal();
      return;
    }

    await sendMessage({
      prompt: sanitizedPrompt,
      formValues: data as Record<string, string>,
    });
  };

  useEffect(() => {
    const carryForwardData = readCarryForward();

    if (
      !isClient ||
      !carryForwardData?.prompt ||
      carryForwardData?.feature !== ExtraFeaturesList.MINI_APPS
    )
      return;

    if (carryForwardData.formValues) {
      formHook.reset(carryForwardData.formValues);
    }

    clearCarryForward();

    if (!user) {
      return;
    }

    if (hasConsumedCredits) {
      openLimitModal();
      return;
    }

    if (carryForwardData.prompt) {
      sendMessage({
        prompt: carryForwardData.prompt,
        formValues: carryForwardData.formValues,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClient, hasConsumedCredits]);

  return {
    onSubmit,
    formHook,
  };
};
