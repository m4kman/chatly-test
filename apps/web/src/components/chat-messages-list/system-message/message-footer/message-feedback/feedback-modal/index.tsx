import type { FC } from 'react';
import type { MessageFeedback } from '@/constants/message-feedback';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
} from '@repo/ui/dialog';

import TextareaAutosize from 'react-textarea-autosize';
import { Chip } from '@/components/chip';

import { useFeedbackModal } from './use-feedback-modal';

interface FeedbackModalProps {
  handleFeedbackSubmit: (
    feedbackReaction: MessageFeedback,
    feedbackMessage?: string
  ) => void;
}

export const FeedbackModal: FC<FeedbackModalProps> = ({
  handleFeedbackSubmit,
}) => {
  const {
    feedbackMessages,
    handleSelectMessage,
    selectedMessage,
    isFeedbackModalOpen,
    toggleFeedbackModal,
    handleFeedbackMessageChange,
    submitDisabled,
    onSubmit,
  } = useFeedbackModal({ handleFeedbackSubmit });

  return (
    <Dialog open={isFeedbackModalOpen} onOpenChange={toggleFeedbackModal}>
      <DialogContent
        onOpenAutoFocus={(e) => {
          e.preventDefault();
        }}
        className="flex w-[343px] flex-col items-center justify-center tablet:w-[460px]"
      >
        <DialogHeader className="flex h-20 w-full items-center justify-between p-4 tablet:p-6">
          <DialogTitle className="text-heading-xs font-medium">
            Provide Additional Feedback
          </DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <div className="flex flex-col items-center justify-center gap-6 p-4 tablet:p-6">
          <div className="flex w-full flex-wrap items-start justify-start gap-3">
            {feedbackMessages.map((message: string) => (
              <Chip.Root
                key={message}
                size="md"
                className={cn(
                  'box-border w-fit cursor-pointer rounded-full border border-tertiary px-2.5 py-1 text-body-xs text-secondary',
                  {
                    'border-inverse bg-fill-secondary':
                      selectedMessage === message,
                  }
                )}
                onClick={() => {
                  handleSelectMessage(message);
                }}
              >
                {message}
              </Chip.Root>
            ))}
          </div>
          <div className="w-full overflow-hidden rounded-xl">
            <TextareaAutosize
              className="max-h-[116px] w-full resize-none rounded-xl border border-tertiary bg-transparent px-3 py-2 text-body-sm text-primary placeholder:text-secondary focus-within:ring-0 focus:ring-0 focus:outline-hidden active:ring-0 tablet:max-h-24"
              placeholder="Type your feedback here (optional)"
              minRows={1}
              onChange={handleFeedbackMessageChange}
            />
          </div>
          <div className="flex w-full items-center justify-end">
            <Button
              variant="primary"
              className="px-6 py-2"
              onClick={onSubmit}
              disabled={submitDisabled}
            >
              Submit
            </Button>
          </div>
        </div>
      </DialogContent>
      <DialogOverlay className="fixed inset-0 z-50 bg-black/30" />
    </Dialog>
  );
};
