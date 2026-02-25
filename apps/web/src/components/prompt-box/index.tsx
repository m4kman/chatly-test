'use client';

import type { FC } from 'react';
import type { PromptBoxRootProps } from './prompt-box.types';
import { ArrowRightBendDownIcon } from '@repo/icons/arrow-right-bend-down';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { FormLabelWithContext } from '@repo/ui/form';

import { WithTooltip } from '@repo/ui/tooltip';
import { FileButton } from '@/components/prompt-box/file-button';
import { FilesPreview } from '@/components/prompt-box/files-preview';
import { EditorCustomProvider } from '@/contexts/editor-context';
import { PromptBoxRecorderProvider } from '@/contexts/prompt-box-recorder';
import { FILE_UPLOADING_EMPTY_STATE } from '@/hooks/use-file-upload/use-file-upload.constants';
import { usePromptBoxPlaceholder } from '@/hooks/use-prompt-box-placeholder';

import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';
import { ModelSelection } from '../model-selection';
import { ModelSelectionVariant } from '../model-selection/model-selection.types';
import { PromptBoxActions } from './prompt-box-actions';
import { PromptBoxDropdown } from './prompt-box-dropdown';
import { PromptBoxSettings } from './prompt-box-settings';
import { PromptBoxTipTap } from './prompt-box-tiptap';
import { usePromptBox } from './use-prompt-box';

const PromptBoxRoot: FC<PromptBoxRootProps> = ({
  children,
  className,
  autoExpand = false,
  allowFilesUpload = true,
  allowMessageStop = true,
  allowConcurrentPrompts = false,
  formHook,
  files = [],
  uploadingFiles = FILE_UPLOADING_EMPTY_STATE,
  openFilePicker = () => {},
  removeFile = () => {},
  onSubmit,
  prompt,
  disabled,
  generatingResponse,
  stopMessage = () => {},
  onFilePaste = () => {},
  currentPromptPreset = null,
  shouldShowTooltipAnimation,
  promptBoxPresetTooltipContent,
  clearOnSubmit = true,
  showSingleLinePromptBox = false,
  showSelectionInPromptBox = false,
  promptBoxSelectionText = '',
  handleCloseReferencing = () => {},
  showLoader = false,
  showWebSearchToggle = false,
  showModelDropdown = false,
}) => {
  const {
    handleSubmit,
    onContainerClick,
    currentModelInfo,
    isModelSelectionOpen,
    setIsModelSelectionOpen,
    isWebSearch,
    setIsWebSearch,
    shouldAnimateBorder,
  } = usePromptBox({
    formHook,
    onSubmit,
    clearOnSubmit,
  });

  return (
    <WithTooltip
      content={promptBoxPresetTooltipContent}
      tooltipProps={{
        open: shouldShowTooltipAnimation,
      }}
    >
      <div className="relative">
        {shouldAnimateBorder && (
          <div className="animate-border-glow-left pointer-events-none absolute inset-0 rounded-[28px]" />
        )}
        <FormLabelWithContext
          className={cn(
            'group flex min-h-[100px] w-full flex-col gap-0 rounded-[28px] border border-secondary bg-fill-variant px-3 pb-3 shadow-[0_2px_8px_-1px_rgba(0,0,0,0.08)] transition duration-500 focus-within:border-secondary hover:border-secondary focus:border-secondary focus-visible:border-secondary active:border-secondary tablet:min-h-[108px]',
            {
              'tablet:min-h-[104px]': showSingleLinePromptBox,
              'gap-3': files.length > 0 || uploadingFiles.files.length > 0,
              'pt-3':
                !allowFilesUpload ||
                (files.length === 0 && uploadingFiles.files.length === 0),
              'bg-fill-disabled duration-150': showLoader,
            },
            className
          )}
          htmlFor={PromptBoxSchemaKeys.PROMPT}
          tabIndex={0}
          data-prompt-box
          onClick={onContainerClick}
        >
          {showSelectionInPromptBox && (
            <div className="flex w-full flex-col items-center justify-center gap-2 border-b border-primary pb-4">
              <div className="flex w-full items-center justify-between">
                <div className="flex items-center justify-center gap-2 pl-2">
                  <ArrowRightBendDownIcon className="size-4 text-secondary" />
                  <p className="text-body-sm font-medium text-secondary">
                    Referencing
                  </p>
                </div>
                <Button
                  variant="icon-ghost"
                  size="icon-xs"
                  shape="pill"
                  onClick={handleCloseReferencing}
                >
                  <XIcon />
                </Button>
              </div>
              <p className="line-clamp-3 max-h-[60px] w-full text-body-sm text-wrap text-tertiary">
                &quot;{promptBoxSelectionText}&quot;
              </p>
            </div>
          )}
          {allowFilesUpload && (
            <FilesPreview
              uploadingFiles={uploadingFiles}
              files={files}
              removeFile={removeFile}
            />
          )}
          <form
            className="flex w-full flex-col items-end justify-between gap-4"
            onSubmit={handleSubmit}
          >
            <PromptBoxTipTap
              clearOnSubmit={clearOnSubmit}
              autoExpand={autoExpand}
              allowFilesUpload={allowFilesUpload}
              onFilePaste={onFilePaste}
              formHook={formHook}
              onSubmit={onSubmit}
              currentPromptPreset={currentPromptPreset}
              showSingleLinePromptBox={showSingleLinePromptBox}
            />
            <div className="flex w-full items-center justify-between gap-2">
              {allowFilesUpload && !showWebSearchToggle && (
                <FileButton
                  loading={uploadingFiles.files.length !== 0}
                  openFilePicker={openFilePicker}
                  prompt={prompt}
                  files={files}
                  currentPromptPreset={currentPromptPreset}
                />
              )}
              {allowFilesUpload && showWebSearchToggle && (
                <PromptBoxDropdown
                  openFilePicker={openFilePicker}
                  setIsWebSearch={setIsWebSearch}
                  isWebSearch={isWebSearch}
                />
              )}
              <div className="flex w-full items-center justify-end gap-3">
                {children}
                {showModelDropdown && (
                  <ModelSelection
                    variant={ModelSelectionVariant.PROMPT_BOX}
                    isOpen={isModelSelectionOpen}
                    setIsOpen={setIsModelSelectionOpen}
                    activeModel={currentModelInfo}
                  />
                )}
                <PromptBoxActions
                  disabled={disabled}
                  generatingResponse={generatingResponse}
                  stopMessage={stopMessage}
                  allowMessageStop={allowMessageStop}
                  allowConcurrentPrompts={allowConcurrentPrompts}
                  showLoader={showLoader}
                  prompt={prompt}
                  hasFiles={uploadingFiles.files.length > 0 || files.length > 0}
                />
              </div>
            </div>
          </form>
        </FormLabelWithContext>
      </div>
    </WithTooltip>
  );
};

export const PromptBoxWithProvider: FC<PromptBoxRootProps> = ({
  dynamicPlaceholder,
  ...props
}) => {
  const placeholder = usePromptBoxPlaceholder({
    dynamicPlaceholder,
  });

  return (
    // eslint-disable-next-line jsx-a11y/no-autofocus
    <EditorCustomProvider placeholder={placeholder} autoFocus="end">
      <PromptBoxRecorderProvider>
        <PromptBoxRoot {...props} />
      </PromptBoxRecorderProvider>
    </EditorCustomProvider>
  );
};

export const PromptBox = {
  Root: PromptBoxWithProvider,
  Settings: PromptBoxSettings,
};
