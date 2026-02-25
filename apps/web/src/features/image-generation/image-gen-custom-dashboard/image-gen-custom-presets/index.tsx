import type { ImageGenCustomDashboardConfig } from '@repo/types/remote-config';
import type { Dispatch, FC, RefObject, SetStateAction } from 'react';
import { cn } from '@repo/ui/cn';

import { useImageGenUtmModel } from '@/hooks/use-image-gen-utm-model';
import { ImageGenPresetPrompts } from '@/layouts/image-generation-layout/image-gen-presets/image-gen-preset-prompts';
import { useImageGenPresetPrompt } from '@/layouts/image-generation-layout/image-gen-presets/image-gen-preset-prompts/use-image-gen-preset-prompt';

import { ImageGenCustomPresetItem } from './image-gen-custom-preset-item';
import { ImageGenCustomSteps } from './image-gen-custom-steps';

interface ImageGenCustomPresetsProps {
  presetList: ImageGenCustomDashboardConfig['presetList'];
  creationSteps: ImageGenCustomDashboardConfig['creationSteps'];
  containerRef: RefObject<HTMLDivElement | null>;
  selectedPresetIndex: number | null;
  setSelectedPresetIndex: Dispatch<SetStateAction<number | null>>;
}
export const ImageGenCustomPresets: FC<ImageGenCustomPresetsProps> = ({
  presetList,
  creationSteps,
  containerRef,
  selectedPresetIndex,
  setSelectedPresetIndex,
}) => {
  const { isUtmModelB } = useImageGenUtmModel();
  const {
    handleExploreExamplesAndInspirations,
    handlePresetPromptClick,
    presetsContainerRef,
    preset,
    categoryContainerRef,
  } = useImageGenPresetPrompt({
    selectedIndex: selectedPresetIndex,
    setSelectedIndex: setSelectedPresetIndex,
  });

  return (
    <div className="flex w-full items-center gap-4 desktop-sm:flex-wrap desktop-sm:justify-center">
      <div className="flex w-full flex-col items-center gap-24">
        <ImageGenPresetPrompts
          selectedIndex={selectedPresetIndex}
          handlePresetPromptClick={handlePresetPromptClick}
          handleExploreExamplesAndInspirations={
            handleExploreExamplesAndInspirations
          }
          presetsContainerRef={presetsContainerRef}
          preset={preset}
        />

        <div
          className={cn('flex w-full flex-col items-center gap-24', {
            'flex-col-reverse': isUtmModelB,
          })}
        >
          <ImageGenCustomSteps
            creationSteps={creationSteps}
            isUtmModelB={isUtmModelB ?? false}
          />
          <ImageGenCustomPresetItem
            presetList={presetList}
            setSelectedPresetIndex={setSelectedPresetIndex}
            containerRef={containerRef}
            isUtmModelB={isUtmModelB ?? false}
            categoryContainerRef={categoryContainerRef}
          />
        </div>
      </div>
    </div>
  );
};
