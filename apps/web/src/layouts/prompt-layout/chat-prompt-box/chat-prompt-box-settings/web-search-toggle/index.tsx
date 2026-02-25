import { CrossIcon } from '@repo/icons/cross';
import { GlobeStarIcon } from '@repo/icons/globe-star-icon';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { WithTooltip } from '@repo/ui/tooltip';

import { useCallback, useMemo } from 'react';
import { useChatContext } from '@/contexts/chat-context';
import { usePromptBoxRecorder } from '@/contexts/prompt-box-recorder';

export const WebSearchToggle = () => {
  const { isWebSearch, setIsWebSearch } = useChatContext();
  const { isRecording, isProcessing } = usePromptBoxRecorder();

  const buttonVariant = useMemo(
    () => (isWebSearch ? 'brand-tonal' : 'ghost'),
    [isWebSearch]
  );

  const toggleWebSearch = useCallback(() => {
    setIsWebSearch((prev) => !prev);
  }, [setIsWebSearch]);

  return (
    <WithTooltip
      content="Web search"
      tooltipContentProps={{
        side: 'bottom',
        sideOffset: 3,
      }}
      size="sm"
    >
      <Button
        type="button"
        variant={buttonVariant}
        size="sm"
        shape="pill"
        className={cn(
          'group/toggle py-1.5 pr-2 pl-2 text-secondary transition-all duration-150 tablet:pr-2.5 [&>svg]:stroke-[1.5]',
          {
            'bg-transparent text-brand': isWebSearch,
          }
        )}
        disabled={isRecording || isProcessing}
        onClick={toggleWebSearch}
      >
        <div
          className={cn('hidden rounded-full p-0.5', {
            'group-hover/toggle:bg-fill-brand-secondary group-hover/toggle:tablet:flex':
              isWebSearch,
          })}
        >
          <CrossIcon
            className={cn(
              'size-3 shrink-0 rounded-full stroke-[1.5] transition-all duration-150'
            )}
          />
        </div>
        <GlobeStarIcon
          className={cn('shrink-0 transition-all duration-150', {
            'group-hover/toggle:hidden': isWebSearch,
          })}
        />
        <p className="hidden tablet:block">Web Search</p>
      </Button>
    </WithTooltip>
  );
};
