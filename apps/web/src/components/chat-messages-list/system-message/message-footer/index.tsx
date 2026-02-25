import type { FeatureList } from '@repo/constants/features';
import type { Model } from '@repo/types/remote-config';
import type { Dispatch, FC, SetStateAction } from 'react';
import type { UserMessage } from '../../chat-messages-list.types';
import { CheckIcon } from '@repo/icons/check';
import { CopyIcon } from '@repo/icons/copy';
import { RefreshIcon } from '@repo/icons/refresh';

import { Button } from '@repo/ui/button';
import { ModelSelection } from '@/components/model-selection';

import { ModelSelectionVariant } from '@/components/model-selection/model-selection.types';

import { MessageFeedback } from './message-feedback';
import { TTSControls } from './tts-controls';
import { useMessageFooter } from './use-message-footer';

interface SystemMessageFooterProps {
  model: string;
  content: string;
  parentId: string;
  isModelSelectionOpen: boolean;
  setIsModelSelectionOpen: Dispatch<SetStateAction<boolean>>;
  userMessageContainsFiles: boolean;
  userMessage: UserMessage;
  messageId: string;
  regenerateMessage: (id: string, model: Model) => void;
  isWebSearch: boolean;
  feature: FeatureList;
  isLandingPage?: boolean;
}

export const MessageFooter: FC<SystemMessageFooterProps> = ({
  model,
  content,
  parentId,
  isModelSelectionOpen,
  setIsModelSelectionOpen,
  userMessageContainsFiles,
  userMessage,
  messageId,
  regenerateMessage,
  isWebSearch,
  feature,
  isLandingPage,
}) => {
  const {
    handleRegenerate,
    showCopied,
    handleCopy,
    showModelDropdown,
    activeModel,
    shouldShowFeedback,
    shouldShowTTS,
    isLoading,
    isPlaying,
    stop,
    handleVolumePlayClick,
  } = useMessageFooter(
    parentId,
    userMessageContainsFiles,
    model,
    regenerateMessage,
    isWebSearch,
    feature,
    userMessage,
    content
  );

  return (
    <div className="relative -ml-2 flex items-center text-secondary">
      {!showCopied ? (
        <Button
          variant="icon-ghost"
          size="icon-sm"
          onClick={() => handleCopy(content)}
        >
          <CopyIcon className="size-[18px]!" />
          <span className="sr-only">Copy</span>
        </Button>
      ) : (
        <div className="flex items-center">
          <CheckIcon className="size-4" />
        </div>
      )}

      <Button
        variant="icon-ghost"
        size="icon-sm"
        onClick={() => handleRegenerate(model)}
      >
        <RefreshIcon className="size-4" />
        <span className="sr-only">Regenerate</span>
      </Button>

      {shouldShowFeedback && (
        <MessageFeedback
          chatId={parentId}
          messageId={messageId}
          parentMessageId={parentId}
          selectedLLM={model}
          feature={feature}
        />
      )}

      {shouldShowTTS && (
        <TTSControls
          isLoading={isLoading}
          isPlaying={isPlaying}
          stop={stop}
          handleVolumePlayClick={handleVolumePlayClick}
        />
      )}

      {showModelDropdown && !isLandingPage && (
        <ModelSelection
          isOpen={isModelSelectionOpen}
          setIsOpen={setIsModelSelectionOpen}
          variant={ModelSelectionVariant.SYSTEM_RESPONSE}
          valueChangeHandler={handleRegenerate}
          activeModel={activeModel}
        />
      )}
    </div>
  );
};
