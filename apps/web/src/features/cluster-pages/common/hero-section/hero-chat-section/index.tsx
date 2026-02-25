import type { PropsWithClassName } from '@repo/types/common';
import type { FC, RefObject } from 'react';
import type { UIMessage } from '@/types/chat';
import { ArrowLeftIcon } from '@repo/icons/arrow-left';
import { Button } from '@repo/ui/button';

import { cn } from '@repo/ui/cn';
import { ChatMessagesList } from '@/components/chat-messages-list';
import { ChatPromptBox } from '@/layouts/prompt-layout/chat-prompt-box';

import { useHeroChatSection } from './use-hero-chat-section';

interface HeroChatSectionProps extends PropsWithClassName {
  title: string;
  messages: UIMessage[];
}

export const HeroChatSection: FC<HeroChatSectionProps> = ({
  title,
  messages,
  className,
}) => {
  const {
    contentRef,
    stopScroll,
    escapedFromLock,
    scrollRef,
    onBackClick,
    generatingResponse,
    error,
    regenerateMessage,
  } = useHeroChatSection();

  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 overflow-hidden px-4 py-8 tablet:gap-8 tablet:py-12 desktop:px-32">
      <h1 className="hidden text-center text-heading-xl font-semibold text-primary tablet:block">
        {title}
      </h1>
      <div
        className={cn(
          'flex size-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-white laptop:w-[840px] desktop:w-[1064px]',
          className
        )}
      >
        <div className="flex w-full items-center justify-start p-2 pb-1 laptop:p-3 laptop:pb-2">
          <Button
            className="flex items-center justify-center gap-2 rounded-none bg-transparent px-[9px] py-1.5 text-body-sm text-primary hover:bg-transparent active:bg-transparent disabled:bg-transparent disabled:text-disabled laptop:px-2 laptop:py-3"
            onClick={onBackClick}
            disabled={generatingResponse}
          >
            <ArrowLeftIcon className="size-3 laptop:size-4" />
            Back
          </Button>
        </div>
        <div className="flex size-full flex-col items-center justify-between overflow-hidden pb-3 tablet:pb-6 laptop:pb-6">
          <div
            className="scrollbar-minimal flex size-full items-start justify-center overflow-x-hidden overflow-y-auto px-3 laptop:px-9 desktop:px-[148px]"
            data-lenis-prevent
            ref={scrollRef}
          >
            <ChatMessagesList
              messages={messages}
              isChatHistory={false}
              ref={contentRef as RefObject<HTMLDivElement | null>}
              stopScroll={stopScroll}
              escapedFromLock={escapedFromLock}
              regenerateMessage={regenerateMessage}
              error={error}
              isLandingPage
            />
          </div>

          <div
            className="w-full p-2 px-3 laptop:px-9 desktop:px-[148px]"
            data-lenis-prevent
          >
            <ChatPromptBox isLandingPage />
          </div>
        </div>
      </div>
    </div>
  );
};
