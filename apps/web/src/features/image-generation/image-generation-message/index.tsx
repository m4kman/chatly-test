import type { FC } from 'react';

import { Button } from '@repo/ui/button';

import { ImageGenerationMessageDesktop } from './image-generation-message-desktop';
import { ImageGenerationMessageMobile } from './image-generation-message-mobile';
import { useImageGenerationMessage } from './use-image-generate-message';

interface ImageGenerationMessageProps {
  messageId: string;
  userMessageId: string;
}

export const ImageGenerationMessage: FC<ImageGenerationMessageProps> = ({
  messageId,
  userMessageId,
}) => {
  const {
    data,
    hasFinishedGeneration,
    messageAssets,
    handleScrollToMessage,
    regenerateMessage,
    loading,
  } = useImageGenerationMessage(messageId);

  if (!data || !messageAssets) return null;

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
    <div
      onClick={handleScrollToMessage}
      className="group/image-generation-message flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-primary bg-fill-variant p-3 transition-all duration-200 hover:border-primary-hover hover:bg-fill-variant-hover tablet:h-[68px] tablet:px-3 tablet:py-2"
    >
      <ImageGenerationMessageMobile
        data={messageAssets}
        isFinished={hasFinishedGeneration}
      />
      <ImageGenerationMessageDesktop
        data={messageAssets}
        isFinished={hasFinishedGeneration}
      />
      {hasFinishedGeneration && (
        <div className="hidden items-center gap-2 group-hover/image-generation-message:tablet:flex">
          <Button
            variant="secondary-variant"
            size="sm"
            shape="rect"
            disabled={loading}
            onClick={(e) => {
              e.stopPropagation();
              regenerateMessage(userMessageId);
            }}
          >
            Recreate
          </Button>
        </div>
      )}
    </div>
  );
};
