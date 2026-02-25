import { DialogName } from '@repo/constants/dialogs';

import { useDialogStore } from '@repo/stores/dialog-store';
import { useEffect, useMemo } from 'react';
import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';
import { SystemMessageTypeEnum } from '@/types/chat';

export const useMiniAppFormOutput = () => {
  const { outputSectionLabel, messages, generatingResponse } =
    useMiniAppContext();

  const { isFullViewOpen, setIsFullViewOpen } = useDialogStore((state) => ({
    isFullViewOpen: state.isDialogOpen(
      DialogName.MINI_APP_FORM_OUTPUT_FULL_VIEW
    ),
    setIsFullViewOpen: (open: boolean) =>
      state.setDialogOpen(DialogName.MINI_APP_FORM_OUTPUT_FULL_VIEW, open),
  }));

  const lastAssistantMessage = useMemo(() => {
    const assistantMessages = messages.filter(
      (msg) => msg.role === 'assistant'
    );
    return assistantMessages[assistantMessages.length - 1];
  }, [messages]);

  const messageText = useMemo(() => {
    if (!lastAssistantMessage) return '';
    return lastAssistantMessage.content[SystemMessageTypeEnum.TOKEN] || '';
  }, [lastAssistantMessage]);

  const isResponseGenerated = useMemo(() => {
    return !!messageText && !generatingResponse;
  }, [messageText, generatingResponse]);

  useEffect(() => {
    if (isResponseGenerated) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [isResponseGenerated]);

  return {
    outputSectionLabel,
    isFullViewOpen,
    setIsFullViewOpen,
    generatedResponse: messageText,
    isLoading: generatingResponse,
    isResponseGenerated,
  };
};
