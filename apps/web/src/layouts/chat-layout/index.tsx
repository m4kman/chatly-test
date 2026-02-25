'use client';

import type { FC } from 'react';

import type { ChatMessageSyncResponse } from '@/services/chat/chat-service.types';
import { cn } from '@repo/ui/cn';
import { PromotionBanner } from '@/components/promotion-banner';
import { PromptBoxHeader } from '@/components/prompt-box-header';
import { ToolsTouchpoint } from '@/components/prompt-box-header/tools-touchpoint';
import { ChatPresets } from '@/features/chat-presets';
import { ChatHistoryPageSkeleton } from '@/features/chat/chat-history-page-skeleton';
import { ChatView } from '@/features/chat/chat-view';

import { useElementHeight } from '@/hooks/use-element-height';
import { ChatPromptBox } from '@/layouts/prompt-layout/chat-prompt-box';
import { ModelDashboard } from '@/layouts/prompt-layout/model-dashboard';
import { getPromptBoxTranslationClasses } from './chat-layout.utils';
import { useChatLayout } from './use-chat-layout';

interface ChatLayoutProps {
  initialMessages?: ChatMessageSyncResponse[] | null;
}

export const ChatLayout: FC<ChatLayoutProps> = ({ initialMessages }) => {
  const {
    showNewChat,
    showLoading,
    showModelDashboard,
    greetings,
    promptPresetsRef,
    isBannerVisible,
    user,
  } = useChatLayout({ initialMessages });

  const { ref: promptBoxRef, height: promptBoxHeight } =
    useElementHeight<HTMLDivElement>();

  const promptBoxTranslationClasses = getPromptBoxTranslationClasses(
    showNewChat,
    showModelDashboard,
    isBannerVisible,
    user
  );

  return (
    <div className="relative flex size-full flex-col overflow-hidden">
      <div
        className={cn(
          'pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center opacity-0 transition-opacity delay-100 duration-200 ease-out',
          { 'pointer-events-auto opacity-100': showNewChat }
        )}
      >
        <PromotionBanner className="mb-40 hidden tablet:flex" />

        <div
          className={cn(
            'flex w-full max-w-[786px] flex-col gap-6 px-4 tablet:-translate-y-(--navbar-height) tablet:gap-8 tablet:px-6 laptop:px-4',
            {
              'gap-6 tablet:gap-8 laptop:gap-8 desktop:gap-8':
                showModelDashboard,
            }
          )}
        >
          {showModelDashboard ? (
            <ModelDashboard />
          ) : (
            <PromptBoxHeader greetings={greetings} />
          )}
          <div
            className={cn({
              'h-[650px] tablet:h-[240px]': showModelDashboard,
            })}
            style={
              !showModelDashboard
                ? {
                    height:
                      promptBoxHeight != null
                        ? `${promptBoxHeight}px`
                        : '142px',
                    flexGrow: 1,
                    flexShrink: 0,
                  }
                : undefined
            }
          />
          {!showModelDashboard && (
            <ToolsTouchpoint className="hidden tablet:flex" />
          )}
          <PromotionBanner className="tablet:hidden" />
        </div>
      </div>

      <div
        className={cn(
          'min-h-0 flex-1 overflow-hidden opacity-100 transition-opacity duration-300 ease-out',
          { 'opacity-0': showNewChat }
        )}
      >
        {showLoading ? (
          <ChatHistoryPageSkeleton />
        ) : (
          !showNewChat && <ChatView />
        )}
      </div>

      <div
        className={cn(
          'z-20 flex w-full flex-col items-center transition-transform duration-300 ease-out',
          promptBoxTranslationClasses
        )}
      >
        <div
          className={cn(
            'flex w-full flex-col gap-6 px-4 transition-[max-width] duration-300 ease-out tablet:gap-8 tablet:px-6 laptop:px-4',
            {
              'max-w-[786px]': showNewChat,
              'max-w-[800px] desktop-sm:max-w-[956px] xl:max-w-[1154px]':
                !showNewChat,
            }
          )}
          ref={promptPresetsRef}
        >
          <div className="flex w-full flex-col items-center" ref={promptBoxRef}>
            <ChatPromptBox />
            {showNewChat && showModelDashboard && <ChatPresets />}
          </div>
        </div>
      </div>
    </div>
  );
};
