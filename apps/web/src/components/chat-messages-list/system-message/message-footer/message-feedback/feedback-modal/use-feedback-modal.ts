import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useCallback, useEffect, useState } from 'react';

import { useShallow } from 'zustand/react/shallow';
import { toast } from '@/components/toast';
import { MessageFeedback } from '@/constants/message-feedback';

interface UseFeedbackModalParams {
  handleFeedbackSubmit: (
    feedbackReaction: MessageFeedback,
    feedbackMessage?: string
  ) => void;
}

export const useFeedbackModal = ({
  handleFeedbackSubmit,
}: UseFeedbackModalParams) => {
  const feedbackMessages = useRemoteConfigStoreContext(
    (state) => state.feedbackMessages
  );
  const { isFeedbackModalOpen, toggleDialog } = useDialogStore(
    useShallow((state) => ({
      isFeedbackModalOpen: state.isDialogOpen(DialogName.FEEDBACK_MODAL),
      toggleDialog: state.toggleDialog,
    }))
  );

  const toggleFeedbackModal = useCallback(() => {
    toggleDialog(DialogName.FEEDBACK_MODAL);
  }, [toggleDialog]);

  const [selectedMessage, setSelectedMessage] = useState<
    null | (typeof feedbackMessages)[number]
  >(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');

  useEffect(() => {
    if (isFeedbackModalOpen) {
      setSelectedMessage(null);
      setFeedbackMessage('');
    }
  }, [isFeedbackModalOpen]);

  const handleFeedbackMessageChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setFeedbackMessage(e.target.value);
  };

  const handleSelectMessage = (message: (typeof feedbackMessages)[number]) => {
    setSelectedMessage((prev) => (prev === message ? null : message));
  };

  const submitDisabled =
    feedbackMessage.trim().length === 0 && !selectedMessage;

  const handleModalClose = () => {
    handleFeedbackSubmit(MessageFeedback.DISLIKE);
  };

  const onSubmit = () => {
    try {
      const feedbackMessageText = [selectedMessage, feedbackMessage.trim()]
        .filter(Boolean)
        .join(', ');

      handleFeedbackSubmit(MessageFeedback.DISLIKE, feedbackMessageText);
      toast.success('Thanks for your feedback', {
        className: 'text-label-sm font-normal',
      });
      toggleFeedbackModal();
    } catch {
      toast.error('Error submitting feedback');
    }
  };

  return {
    feedbackMessages,
    handleSelectMessage,
    selectedMessage,
    isFeedbackModalOpen,
    toggleFeedbackModal: () => {
      handleModalClose();
      toggleFeedbackModal();
    },
    handleFeedbackMessageChange,
    feedbackMessage,
    submitDisabled,
    onSubmit,
  };
};
