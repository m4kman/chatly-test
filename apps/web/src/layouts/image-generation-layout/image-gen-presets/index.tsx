'use client';

import { cn } from '@repo/ui/cn';
import { useState } from 'react';

import { HorizontalScrollShadowWrapper } from '@/components/horizontal-scroll-shadow-wrapper';

import { ImageGenPresetItem } from './image-gen-preset-item';
import { ImageGenPresetPrompts } from './image-gen-preset-prompts';
import { useImageGenPresetPrompt } from './image-gen-preset-prompts/use-image-gen-preset-prompt';
import { useImageGenPresets } from './use-image-gen-presets';

export const ImageGenPresets = () => {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number | null>(
    null
  );
  const { filteredImageGenPresets } = useImageGenPresets();

  const {
    handleExploreExamplesAndInspirations,
    handlePresetPromptClick,
    presetsContainerRef,
    preset,
    handlePresetClick,
    checkProAccessRequirement,
  } = useImageGenPresetPrompt({
    selectedIndex: selectedPresetIndex,
    setSelectedIndex: setSelectedPresetIndex,
  });

  return (
    <HorizontalScrollShadowWrapper
      hideScrollBar
      size={40}
      className={cn(
        'h-full max-h-[178.4px] max-w-[calc(100vw-32px)] pt-4 pb-2 pl-4 tablet:max-w-[704px] tablet:pt-7 laptop:max-h-[178px] desktop-sm:max-h-[284px] desktop-sm:max-w-[976px]'
      )}
    >
      <div className="flex w-full items-center gap-2 desktop-sm:flex-wrap desktop-sm:justify-center desktop-sm:gap-4">
        <ImageGenPresetPrompts
          selectedIndex={selectedPresetIndex}
          handlePresetPromptClick={handlePresetPromptClick}
          handleExploreExamplesAndInspirations={
            handleExploreExamplesAndInspirations
          }
          presetsContainerRef={presetsContainerRef}
          preset={preset}
        />
        {selectedPresetIndex === null && (
          <>
            {filteredImageGenPresets.map((item, idx) => (
              <ImageGenPresetItem
                key={item.label}
                index={idx}
                handlePresetClick={handlePresetClick}
                shouldShowProTag={checkProAccessRequirement({
                  isPro: item.isPro,
                })}
                {...item}
              />
            ))}
          </>
        )}
      </div>
    </HorizontalScrollShadowWrapper>
  );
};
