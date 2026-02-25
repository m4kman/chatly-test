'use client';

import { cn } from '@repo/ui/cn';

import { ImageGenCustomInfo } from '@/features/image-generation/image-gen-custom-dashboard/image-gen-custom-info';
import { ImageGenPromptBox } from '@/layouts/image-generation-layout/image-gen-prompt-box';
import { useImageGenerationLayout } from '@/layouts/image-generation-layout/use-image-generation-layout';

import { ImageEditor } from '../image-editor';

import { ImageGenCustomHeader } from './image-gen-custom-header';
import { ImageGenCustomPresets } from './image-gen-custom-presets';
import { useImageGenCustomDashboard } from './use-image-gen-custom-dashboard';

export const ImageGenerationCustomDashboard = () => {
  const { messages, containerRef } = useImageGenerationLayout();

  const {
    selectedCustomDashboardConfig,
    selectedPresetIndex,
    setSelectedPresetIndex,
  } = useImageGenCustomDashboard();

  if (messages.length > 0) {
    return <ImageEditor />;
  }

  return (
    <section
      className={cn(
        'my-16 flex flex-col items-center gap-16 px-4 desktop-sm:px-6',
        {
          'gap-4': selectedPresetIndex !== null,
        }
      )}
    >
      <div
        className="flex w-full flex-col items-center gap-6"
        ref={containerRef}
      >
        <ImageGenCustomHeader
          icon={selectedCustomDashboardConfig?.image ?? ''}
          name={selectedCustomDashboardConfig?.name ?? ''}
          description={selectedCustomDashboardConfig?.description ?? ''}
        />
        <ImageGenPromptBox />
      </div>
      <div className="flex flex-col items-center gap-48">
        <ImageGenCustomPresets
          creationSteps={
            selectedCustomDashboardConfig?.creationSteps ?? {
              title: '',
              steps: [],
            }
          }
          presetList={
            selectedCustomDashboardConfig?.presetList ?? {
              title: '',
              presets: [],
            }
          }
          containerRef={containerRef}
          selectedPresetIndex={selectedPresetIndex}
          setSelectedPresetIndex={setSelectedPresetIndex}
        />
        <ImageGenCustomInfo
          modelInfo={
            selectedCustomDashboardConfig?.modelInfo ?? {
              title: '',
              cards: [],
            }
          }
          containerRef={containerRef}
        />
      </div>
    </section>
  );
};
