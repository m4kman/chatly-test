'use client';

import { PromotionBanner } from '@/components/promotion-banner';
import { PromptBoxHeader } from '@/components/prompt-box-header';
import { ToolsTouchpoint } from '@/components/prompt-box-header/tools-touchpoint';
import { ImageGenInspirations } from '@/layouts/image-generation-layout/image-gen-inspirations';
import { ImageGenPromptBox } from '@/layouts/image-generation-layout/image-gen-prompt-box';

import { useImageGenerationLayout } from '@/layouts/image-generation-layout/use-image-generation-layout';
import { ImageEditor } from './image-editor';

export const ImageGeneration = () => {
  // TODO: Remove containerRef from useImageGenerationLayout since currently there is a lot of prop drilling
  const { messages, containerRef, greetings } = useImageGenerationLayout();

  if (messages.length > 0) {
    return <ImageEditor />;
  }

  return (
    <section className="mt-[calc(6rem+var(--navbar-height))] flex flex-col items-center gap-12 px-4 tablet:gap-14 desktop-sm:px-6">
      <PromotionBanner className="mt-[-100px] mb-10 hidden tablet:flex" />
      <div className="flex flex-col items-center gap-1">
        <div
          className="flex w-full flex-col items-center gap-4 tablet:gap-8"
          ref={containerRef}
        >
          <PromptBoxHeader
            greetings={greetings.imageGen}
            className="px-7 tablet:px-3"
          />
          <ImageGenPromptBox />
        </div>
        <ToolsTouchpoint className="mt-5" />
      </div>
      <div className="h-px w-full bg-linear-to-r from-[rgb(var(--bg-primary))] via-[rgb(var(--border-primary))] to-[rgb(var(--bg-primary))]" />
      <PromotionBanner className="mt-[-100px] mb-10 tablet:hidden" />
      <ImageGenInspirations containerRef={containerRef} />
    </section>
  );
};
