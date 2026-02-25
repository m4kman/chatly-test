import type { FC } from 'react';

import { PromptBox } from '@/components/prompt-box';
import { useChatPromptBox } from '@/layouts/prompt-layout/chat-prompt-box/use-chat-prompt-box';

export const PromptBoxTemplate: FC = () => {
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
  } = useChatPromptBox({
    isLandingPage: false,
  });
  return (
    <div className="w-[500px]">
      <PromptBox.Root
        formHook={formHook}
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
      />
    </div>
  );
};
