import type { FC } from 'react';
import { ArrowUpIcon } from '@repo/icons/arrow-up';
import { CheckIcon } from '@repo/icons/check';
import { LoaderIcon } from '@repo/icons/loader';
import { MicrophoneIcon } from '@repo/icons/microphone';
import { PauseIcon } from '@repo/icons/pause';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { AnimatePresence, motion } from 'motion/react';

import { usePromptBoxActions } from './use-prompt-box-actions';

interface PromptBoxActionsProps {
  disabled: boolean;
  generatingResponse: boolean;
  stopMessage: () => void;
  allowMessageStop: boolean;
  allowConcurrentPrompts: boolean;
  showLoader: boolean;
  prompt: string;
  hasFiles: boolean;
}

export const PromptBoxActions: FC<PromptBoxActionsProps> = ({
  disabled,
  generatingResponse,
  stopMessage,
  allowMessageStop,
  allowConcurrentPrompts,
  showLoader,
  prompt,
  hasFiles,
}) => {
  const {
    shouldRenderPauseButton,
    shouldRenderSubmitButton,
    shouldRenderAudioButton,
    shouldRenderStopAndCancelButtons,
    stopRecording,
    cancelRecording,
    isProcessing,
    handleMicrophoneClick,
  } = usePromptBoxActions({
    generatingResponse,
    allowConcurrentPrompts,
    allowMessageStop,
    prompt,
    hasFiles,
  });

  if (showLoader) {
    return (
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="icon-primary"
          size="icon-sm"
          shape="pill"
          onClick={stopMessage}
          disabled
        >
          <LoaderIcon className="animate-spin stroke-[1.5]" />
        </Button>
      </div>
    );
  }

  if (shouldRenderPauseButton) {
    return (
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="icon-primary"
          size="icon-sm"
          shape="pill"
          onClick={stopMessage}
        >
          <PauseIcon />
        </Button>
      </div>
    );
  }

  if (shouldRenderAudioButton || shouldRenderSubmitButton) {
    return (
      <div className="flex items-center">
        {shouldRenderAudioButton && (
          <Button
            type="button"
            variant={hasFiles ? 'icon-ghost' : 'icon-primary'}
            size="icon-sm"
            shape="pill"
            disabled={isProcessing}
            onClick={handleMicrophoneClick}
            className={cn('transition-none!', {
              'mr-3': hasFiles,
            })}
          >
            <MicrophoneIcon className="stroke-[1.5]!" />
          </Button>
        )}
        <AnimatePresence mode="wait">
          {shouldRenderSubmitButton && (
            <motion.div
              initial={{
                opacity: prompt.length !== 0 ? 1 : 0,
                width: prompt.length !== 0 ? 'auto' : 0,
              }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{
                opacity: prompt.length !== 0 ? 1 : 0,
                width: prompt.length !== 0 ? 'auto' : 0,
              }}
              transition={{
                type: 'spring',
                stiffness: 500,
                damping: 30,
              }}
              style={{ overflow: 'hidden' }}
            >
              <Button
                type="submit"
                variant="icon-primary"
                size="icon-sm"
                shape="pill"
                disabled={disabled}
                onClick={(e) => e.stopPropagation()}
              >
                <ArrowUpIcon />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (shouldRenderStopAndCancelButtons) {
    return (
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="icon-ghost"
          size="icon-sm"
          shape="pill"
          disabled={isProcessing}
          onClick={cancelRecording}
        >
          <XIcon />
        </Button>
        {isProcessing ? (
          <Button
            type="button"
            variant="icon-ghost"
            size="icon-sm"
            shape="pill"
            disabled
          >
            <LoaderIcon className="animate-spin" />
          </Button>
        ) : (
          <Button
            type="button"
            variant="icon-ghost"
            size="icon-sm"
            shape="pill"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              stopRecording();
            }}
          >
            <CheckIcon />
          </Button>
        )}
      </div>
    );
  }

  return null;
};
