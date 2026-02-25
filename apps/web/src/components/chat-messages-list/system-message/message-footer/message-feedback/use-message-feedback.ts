import type { FeatureList } from '@repo/constants/features';
import type { ChatTextContent } from '@/types/chat';
import { DialogName } from '@repo/constants/dialogs';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';

import { useCallback, useMemo, useState } from 'react';
import { toast } from '@/components/toast';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { MessageFeedback } from '@/constants/message-feedback';
import { useChatContext } from '@/contexts/chat-context';
import { useHistoryContext } from '@/contexts/history-context';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';
import { submitFeedback } from '@/services/feedback';
import { createModelNameForEvent } from '@/utils/analytic-events/model';

interface UseMessageFeedbackParams {
  chatId: string;
  messageId: string;
  parentMessageId: string;
  selectedLLM: string;
  feature: FeatureList;
}

export const useMessageFeedback = ({
  chatId,
  messageId,
  parentMessageId,
  selectedLLM,
  feature,
}: UseMessageFeedbackParams) => {
  const { aggregator } = useAnalyticsContext();
  const models = useRemoteConfigStoreContext((state) => state.models);

  const { messages: aiChatMessages } = useChatContext();

  const userMessage = aiChatMessages.find(
    (message) => message.id === parentMessageId
  );
  const { deviceType } = useHistoryContext();

  const promptText = Array.isArray(userMessage?.content)
    ? (userMessage?.content.find(
        (content): content is ChatTextContent =>
          content.type === 'text' && 'text' in content && !!content.text
      )?.text ?? '')
    : userMessage?.content.toString();

  const {
    page,
    email,
    userId,
    userAccountStatus,
    userPlanPeriod,
    slug,
    userPlan,
    source,
  } = useUserAnalyticsInfo();
  const modelForAnalytics = useMemo(() => {
    return createModelNameForEvent(
      models.find((model) => model.model === selectedLLM)?.name ?? selectedLLM
    );
  }, [models, selectedLLM]);

  const handleFeedbackSubmit = async (
    feedbackReaction: MessageFeedback,
    feedbackMessage?: string
  ) => {
    try {
      await submitFeedback({
        feature,
        chatId,
        messageId,
        selectedLLM,
        feedbackReaction,
        feedbackMessage,
      });

      aggregator.log(
        ANALYTIC_EVENTS.message_feedback.withProperties({
          feedback_type: feedbackReaction,
          dislike_reason: feedbackMessage?.split(', ')[0] ?? '',
          other_reason: feedbackMessage?.split(', ')[1] ?? '',
          prompt_text: promptText,
          model: modelForAnalytics,
          chat_id: chatId,
          message_id: messageId,
          page_name: page,
          source,
          slug,
          email,
          user_id: userId,
          user_account_status: userAccountStatus,
          user_plan_period: userPlanPeriod,
          user_plan: userPlan,
          device: deviceType,
          ...extractUtmParamsFromCookies(),
        })
      );
    } catch {
      toast.error('Error submitting feedback');
    }
  };

  const [feedback, setFeedback] = useState<MessageFeedback>(
    MessageFeedback.NONE
  );

  const openDialog = useDialogStore((state) => state.openDialog);

  const openFeedbackModal = useCallback(() => {
    openDialog(DialogName.FEEDBACK_MODAL);
  }, [openDialog]);

  const handleLike = async () => {
    if (feedback === MessageFeedback.LIKE) {
      return;
    }

    try {
      await handleFeedbackSubmit(MessageFeedback.LIKE);
      setFeedback(MessageFeedback.LIKE);
    } catch {
      toast.error('Error submitting feedback');
    }
  };

  const handleDislike = () => {
    if (feedback === MessageFeedback.DISLIKE) {
      return;
    }

    setFeedback(MessageFeedback.DISLIKE);
    openFeedbackModal();
  };

  return {
    liked: feedback === MessageFeedback.LIKE,
    disliked: feedback === MessageFeedback.DISLIKE,
    handleLike,
    handleDislike,
    handleFeedbackSubmit,
  };
};
