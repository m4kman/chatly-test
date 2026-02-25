'use client';

import type { FC, RefObject } from 'react';

import { PromptBox } from '@/components/prompt-box';
import { IMAGE_GEN_CLASSES } from '@/constants/image-generation';
import { AspectRatioSelection } from '@/features/image-generation/image-gen-settings/aspect-ratio-selection';

import { useImageGenPromptBox } from './use-image-gen-prompt-box';

interface ImageGenPromptBoxProps {
  isInspirations?: boolean;
  aspectRatioRef?: RefObject<HTMLDivElement | null>;
  isLandingPage?: boolean;
}

export const ImageGenPromptBox: FC<ImageGenPromptBoxProps> = ({
  isInspirations = false,
  isLandingPage = false,
  aspectRatioRef,
}) => {
  const {
    formHook,
    onSubmit,
    prompt,
    disabled,
    generatingResponse,
    openFilePicker,
    files,
    removeFile,
    onFilePaste,
    uploadingFiles,
    formRef,
  } = useImageGenPromptBox({ isInspirations });

  return (
    <div
      ref={formRef}
      className="relative flex w-screen flex-col items-center justify-end gap-6 px-4 tablet:w-full tablet:max-w-[704px] tablet:gap-8 tablet:px-0 desktop-sm:max-w-[768px]"
    >
      <div className="w-full">
        <PromptBox.Root
          clearOnSubmit={false}
          allowMessageStop={false}
          allowConcurrentPrompts
          allowFilesUpload
          files={files}
          formHook={formHook}
          onSubmit={onSubmit}
          removeFile={removeFile}
          prompt={prompt}
          disabled={disabled}
          generatingResponse={generatingResponse}
          shouldShowTooltipAnimation={false}
          className={IMAGE_GEN_CLASSES.promptBox}
          openFilePicker={openFilePicker}
          onFilePaste={onFilePaste}
          uploadingFiles={uploadingFiles}
          showModelDropdown={!isLandingPage}
        >
          <PromptBox.Settings.Root className="w-full justify-between">
            <AspectRatioSelection aspectRatioRef={aspectRatioRef} />
          </PromptBox.Settings.Root>
        </PromptBox.Root>
      </div>
    </div>
  );
};
