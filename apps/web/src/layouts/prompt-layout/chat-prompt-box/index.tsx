'use client';

import type { FC } from 'react';

import { PromptBox } from '@/components/prompt-box';

import { WebSearchToggle } from './chat-prompt-box-settings/web-search-toggle';
import { useChatPromptBox } from './use-chat-prompt-box';

interface ChatPromptBoxProps {
  isLandingPage?: boolean;
}

export const ChatPromptBox: FC<ChatPromptBoxProps> = ({
  isLandingPage = false,
}) => {
  const {
    formHook,
    openFilePicker,
    uploadingFiles,
    files,
    removeFile,
    onSubmit,
    prompt,
    disabled,
    generatingResponse,
    stopMessage,
    onFilePaste,
    currentPromptPreset,
    shouldShowTooltipAnimation,
    promptBoxPresetTooltipContent,
    showSingleLinePromptBox,
    allowFileUpload,
    isWebSearch,
  } = useChatPromptBox({ isLandingPage });
  return (
    <div className="w-full max-w-[768px]">
      <PromptBox.Root
        clearOnSubmit
        formHook={formHook}
        allowFilesUpload={allowFileUpload}
        openFilePicker={openFilePicker}
        uploadingFiles={uploadingFiles}
        files={files}
        removeFile={removeFile}
        onSubmit={onSubmit}
        prompt={prompt}
        disabled={disabled}
        generatingResponse={generatingResponse}
        stopMessage={stopMessage}
        onFilePaste={onFilePaste}
        currentPromptPreset={currentPromptPreset}
        shouldShowTooltipAnimation={shouldShowTooltipAnimation}
        promptBoxPresetTooltipContent={promptBoxPresetTooltipContent}
        showSingleLinePromptBox={showSingleLinePromptBox}
        showWebSearchToggle
        showModelDropdown={!isLandingPage}
      >
        {isWebSearch && (
          <PromptBox.Settings.Root className="w-full justify-between">
            <WebSearchToggle />
          </PromptBox.Settings.Root>
        )}
      </PromptBox.Root>
    </div>
  );
};
