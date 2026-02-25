import { CommentIcon } from '@repo/icons/comment';

import { CrossIcon } from '@repo/icons/cross';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { WithTooltip } from '@repo/ui/tooltip';
import { useMemo } from 'react';

import { useChatToggle } from './use-chat-toggle';

export const ChatToggle = () => {
  const { isChatMode, toggleChatMode, isRecording, isProcessing } =
    useChatToggle();

  const buttonVariant = useMemo(
    () => (isChatMode ? 'brand-tonal' : 'ghost'),
    [isChatMode]
  );

  return (
    <WithTooltip
      content="Chat Mode"
      tooltipContentProps={{
        side: 'bottom',
        sideOffset: 3,
      }}
    >
      <Button
        type="button"
        variant={buttonVariant}
        size="sm"
        shape="pill"
        className={cn(
          'group/toggle py-1.5 pr-2 pl-2 text-secondary transition-all duration-150 tablet:pr-2.5 [&>svg]:stroke-[1.5]',
          {
            'bg-transparent text-brand': isChatMode,
          }
        )}
        disabled={isRecording || isProcessing}
        onClick={toggleChatMode}
      >
        <div
          className={cn('hidden rounded-full p-0.5', {
            'group-hover/toggle:bg-fill-brand-secondary group-hover/toggle:tablet:flex':
              isChatMode,
          })}
        >
          <CrossIcon
            className={cn(
              'size-3 shrink-0 rounded-full stroke-[1.5] transition-all duration-150'
            )}
          />
        </div>
        <CommentIcon
          className={cn('shrink-0 transition-all duration-150', {
            'group-hover/toggle:hidden': isChatMode,
          })}
        />
        Chat
      </Button>
    </WithTooltip>
  );
};
