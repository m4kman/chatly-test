import type { FC, RefObject } from 'react';
import { ChevronRightIcon } from '@repo/icons/chevron-right';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

import { ChatMessagesList } from '@/components/chat-messages-list';
import { ScrollToBottomButton } from '@/components/scroll-to-bottom-button';
import { DocsPromptBox } from '@/layouts/ai-docs-layout/docs-prompt-box';

import { useDocsChatView } from './use-docs-chat-view';

interface DocsChatViewProps {
  username?: string;
  setIsEditorBottomSheetOpen: (isOpen: boolean) => void;
}

export const DocsChatView: FC<DocsChatViewProps> = ({
  username,
  setIsEditorBottomSheetOpen,
}) => {
  const {
    messages,
    error,
    regenerateMessage,
    currentRevision,
    isChatHistory,
    scrollRef,
    contentRef,
    isAtBottom,
    stopScroll,
    escapedFromLock,
    isSidebarOpen,
    shouldOpenEditor,
    revisionImageUrl,
    scrollToBottom,
  } = useDocsChatView();
  return (
    <div
      className={cn(
        'relative flex h-full w-full shrink-0 flex-col items-center justify-end bg-primary pt-6 pb-4 transition-all duration-200 desktop-sm:w-[360px] desktop:w-[480px]',
        {
          'desktop:w-75': isSidebarOpen,
          'w-full pt-0 desktop-sm:w-full desktop:w-full': !shouldOpenEditor,
        }
      )}
    >
      {messages.length === 0 ? (
        <p className="absolute top-1/2 left-1/2 w-60 -translate-x-1/2 -translate-y-1/2 text-center text-body-lg text-wrap">
          {username
            ? `Hey ${username}, what do you want to work on?`
            : `What do you want to work on?`}
        </p>
      ) : (
        <div
          className="scrollbar-minimal mb-2 flex size-full flex-col items-center overflow-x-hidden overflow-y-scroll pr-2 pl-(--chat-area-padding)"
          ref={scrollRef}
        >
          <ChatMessagesList
            messages={messages}
            isChatHistory={isChatHistory}
            ref={contentRef as RefObject<HTMLDivElement | null>}
            stopScroll={stopScroll}
            escapedFromLock={escapedFromLock}
            regenerateMessage={regenerateMessage}
            error={error}
          />
          {!isAtBottom && (
            <ScrollToBottomButton scrollToBottom={scrollToBottom} />
          )}
        </div>
      )}
      <div className="flex w-full flex-col items-center justify-center gap-3 pl-(--chat-area-padding)">
        {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events */}
        <div
          role="button"
          tabIndex={0}
          className="flex w-full items-center justify-between rounded-3xl bg-surface p-3 pr-7.5 desktop-sm:hidden"
          onClick={() => setIsEditorBottomSheetOpen(true)}
        >
          <div className="flex items-center justify-center gap-2.5">
            {revisionImageUrl ? (
              <div className="relative flex h-14 w-10.5 items-center justify-center overflow-hidden rounded-xl">
                <Image
                  src={revisionImageUrl}
                  alt="Revision Image"
                  className="size-full overflow-hidden object-cover object-top"
                  fill
                />
              </div>
            ) : (
              <div className="h-14 w-10.5 rounded-xl bg-surface" />
            )}
            <div className="flex flex-col items-start justify-center gap-1">
              <p className="text-label-lg font-semibold text-primary">
                {currentRevision?.title ?? 'Untitled Document'}
              </p>
              <p className="text-label-md text-secondary">
                Click to open preview
              </p>
            </div>
          </div>
          <ChevronRightIcon className="size-5 text-primary" />
        </div>
        <DocsPromptBox />
      </div>
    </div>
  );
};
