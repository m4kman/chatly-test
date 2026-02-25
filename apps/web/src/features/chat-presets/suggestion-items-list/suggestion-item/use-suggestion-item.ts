import type { SuggestionItemProps } from './suggestion-item.types';
import { CHAT_PRESET_TO_EVENT_PRESET_MAP } from '@repo/constants/analytic-events/presets';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_TRIGGERS } from '@repo/constants/analytic-events/subscription-popup-trigger';
import { DialogName } from '@repo/constants/dialogs';
import { useCaptchaStore } from '@repo/stores/captcha-store';
import { useDialogStore } from '@repo/stores/dialog-store';

import { useFileUploadStore } from '@repo/stores/file-upload-store';
import { APIEndpointsEnum } from '@/constants/api-constants';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useChatContext } from '@/contexts/chat-context';
import { useChatFormContext } from '@/contexts/chat-form-context';
import { usePromptLimits } from '@/hooks/use-prompt-limits';

import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';
import { useUserStoreContext } from '@/stores/user-store';

export const useSuggestionItem = ({
  initialPrompt,
  text,
  detailedPrompt,
  currentPromptPreset,
}: SuggestionItemProps) => {
  const { sendMessage } = useChatContext();
  const captchaAction = useCaptchaStore((state) => state.captchaAction);

  const { setCurrentPromptPreset, isLandingPageChat } = useChatConfigContext();
  const [, afterInitialPrompt] = text.split(initialPrompt);

  const isUploading = useFileUploadStore((state) => state.isFileUploading);

  const user = useUserStoreContext((state) => state.user);

  const formHook = useChatFormContext();

  const { hasReachedLimit } = usePromptLimits();

  const hasConsumedFreePrompts = hasReachedLimit(
    APIEndpointsEnum.AGENT_COMPLETIONS
  );

  const openDialog = useDialogStore((state) => state.openDialog);

  const onClickHandler = async () => {
    if (isUploading) {
      return;
    }

    setCurrentPromptPreset(null);

    if (isLandingPageChat) {
      captchaAction(() => sendMessage(detailedPrompt));
      return;
    }

    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.GENERATION_PRESET,
      CHAT_PRESET_TO_EVENT_PRESET_MAP[currentPromptPreset]
    );

    if (user && hasConsumedFreePrompts) {
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        SUBSCRIPTION_POPUP_TRIGGERS.DAILY_LIMIT
      );
      openDialog(DialogName.DAILY_LIMIT);
      return;
    }

    sendMessage(detailedPrompt, formHook.getValues(PromptBoxSchemaKeys.FILES));
  };

  return {
    onClickHandler,
    afterInitialPrompt,
  };
};
