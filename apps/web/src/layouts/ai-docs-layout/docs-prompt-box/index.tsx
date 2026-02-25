import type { FC } from 'react';

import { PromptBox } from '@/components/prompt-box';

import { ChatToggle } from './docs-prompt-box-settings/chat-toggle';
import { useDocsPromptBox } from './use-docs-prompt-box';

interface DocsPromptBoxProps {
  dynamicPlaceholder?: string;
}

export const DocsPromptBox: FC<DocsPromptBoxProps> = ({
  dynamicPlaceholder,
}) => {
  const {
    disabled,
    files,
    formHook,
    onFilePaste,
    onSubmit,
    openFilePicker,
    prompt,
    removeFile,
    uploadingFiles,
    handleCloseReferencing,
    promptBoxSelectionText,
    showSelectionInPromptBox,
    stopMessage,
    loading,
  } = useDocsPromptBox();

  return (
    <div className="w-full max-w-[768px]">
      <PromptBox.Root
        clearOnSubmit
        formHook={formHook}
        allowFilesUpload
        openFilePicker={openFilePicker}
        uploadingFiles={uploadingFiles}
        files={files}
        removeFile={removeFile}
        onSubmit={onSubmit}
        prompt={prompt}
        disabled={disabled}
        generatingResponse={loading}
        stopMessage={stopMessage}
        onFilePaste={onFilePaste}
        shouldShowTooltipAnimation={false}
        showSelectionInPromptBox={showSelectionInPromptBox}
        promptBoxSelectionText={promptBoxSelectionText}
        handleCloseReferencing={handleCloseReferencing}
        dynamicPlaceholder={dynamicPlaceholder}
      >
        <PromptBox.Settings.Root className="w-full justify-between">
          <ChatToggle />
        </PromptBox.Settings.Root>
      </PromptBox.Root>
    </div>
  );
};
