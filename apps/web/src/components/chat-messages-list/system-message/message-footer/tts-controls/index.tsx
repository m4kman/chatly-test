import { LoaderIcon } from '@repo/icons/loader';
import { PauseIcon } from '@repo/icons/pause';
import { VolumeIcon } from '@repo/icons/volume';
import { Button } from '@repo/ui/button';
import { WithTooltip } from '@repo/ui/tooltip';

interface TTSControlsProps {
  isPlaying: boolean;
  isLoading: boolean;
  stop: () => void;
  handleVolumePlayClick: () => void;
}

export const TTSControls = ({
  isPlaying,
  isLoading,
  stop,
  handleVolumePlayClick,
}: TTSControlsProps) => {
  return (
    <>
      {isPlaying && (
        <WithTooltip content="Stop" tooltipContentProps={{ side: 'bottom' }}>
          <Button variant="icon-secondary" size="icon-sm" onClick={stop}>
            <PauseIcon className="size-4" />
            <span className="sr-only">Stop</span>
          </Button>
        </WithTooltip>
      )}

      {!isPlaying && isLoading && (
        <Button variant="icon-ghost" size="icon-sm" disabled>
          <LoaderIcon className="size-4 animate-spin" />
          <span className="sr-only">Loading...</span>
        </Button>
      )}

      {!isPlaying && !isLoading && (
        <WithTooltip
          content="Read Aloud"
          tooltipContentProps={{ side: 'bottom' }}
        >
          <Button
            variant="icon-ghost"
            size="icon-sm"
            onClick={handleVolumePlayClick}
          >
            <VolumeIcon className="size-4" />
            <span className="sr-only">Read Aloud</span>
          </Button>
        </WithTooltip>
      )}
    </>
  );
};
