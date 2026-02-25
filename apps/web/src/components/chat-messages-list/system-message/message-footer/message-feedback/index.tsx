import type { FeatureList } from '@repo/constants/features';
import type { FC } from 'react';
import { ThumbsDownIcon } from '@repo/icons/thumbs-down';
import { ThumbsDownFilledIcon } from '@repo/icons/thumbs-down-filled';
import { ThumbsUpIcon } from '@repo/icons/thumbs-up';
import { ThumbsUpFilledIcon } from '@repo/icons/thumbs-up-filled';
import { Button } from '@repo/ui/button';

import { FeedbackModal } from './feedback-modal';
import { useMessageFeedback } from './use-message-feedback';

interface MessageFeedbackProps {
  chatId: string;
  messageId: string;
  parentMessageId: string;
  selectedLLM: string;
  feature: FeatureList;
}

export const MessageFeedback: FC<MessageFeedbackProps> = ({
  chatId,
  messageId,
  parentMessageId,
  selectedLLM,
  feature,
}) => {
  const { liked, handleLike, disliked, handleDislike, handleFeedbackSubmit } =
    useMessageFeedback({
      chatId,
      messageId,
      parentMessageId,
      selectedLLM,
      feature,
    });

  return (
    <div className="flex items-center">
      <Button variant="icon-ghost" size="icon-sm" onClick={handleLike}>
        {liked ? (
          <ThumbsUpFilledIcon className="size-4" />
        ) : (
          <ThumbsUpIcon className="size-[18px]!" />
        )}
        <span className="sr-only">Like</span>
      </Button>

      <Button variant="icon-ghost" size="icon-sm" onClick={handleDislike}>
        {disliked ? (
          <ThumbsDownFilledIcon className="size-4" />
        ) : (
          <ThumbsDownIcon className="size-[18px]!" />
        )}
        <span className="sr-only">Dislike</span>
      </Button>
      <FeedbackModal handleFeedbackSubmit={handleFeedbackSubmit} />
    </div>
  );
};
