'use client';

import type { FC } from 'react';
import type { ImageCreationSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import { ChevronLeftIcon } from '@repo/icons/chevron-left';
import { ChevronRightIcon } from '@repo/icons/chevron-right';

import { Button } from '@repo/ui/button';
import { useCarousel } from '@/hooks/use-carousel';

import { ImageGenerationSectionCarouselItem } from './image-creation-section-carousel-item';

interface ImageGenerationSectionCarouselProps {
  imageGenerationCards: ImageCreationSection['imageGenerationCards'];
  ctaButtonText: string;
}

export const ImageGenerationSectionCarousel: FC<
  ImageGenerationSectionCarouselProps
> = ({ imageGenerationCards, ctaButtonText }) => {
  const { emblaRef, scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useCarousel({
      loop: false,
      align: 'start',
      direction: 'ltr',
      slidesToScroll: 1,
      containScroll: 'trimSnaps',
    });

  if (!imageGenerationCards || imageGenerationCards.length === 0) {
    return null;
  }

  return (
    <div className="flex w-full max-w-[1580px] flex-col gap-9 overflow-hidden">
      <div className="relative">
        <div className="mx-auto w-full max-w-[1560px]" ref={emblaRef}>
          <div className="flex gap-4">
            {imageGenerationCards.map((card) => (
              <ImageGenerationSectionCarouselItem
                key={card.id}
                prompt={card.prompt}
                imageUrl={card.image}
                buttonText={ctaButtonText}
                blurHash={card.blurhash}
                styleId={card.style_id}
                aspectRatio={card.aspect_ratio}
              />
            ))}
          </div>
        </div>
        {canScrollPrev && (
          <div className="absolute top-0 -left-4 z-10 h-[342px] w-10 bg-linear-to-r from-[rgb(var(--bg-primary))] from-30% to-transparent" />
        )}
        {canScrollNext && (
          <div className="absolute top-0 -right-4 z-10 h-[342px] w-10 bg-linear-to-l from-[rgb(var(--bg-primary))] from-30% to-transparent" />
        )}
      </div>

      <div className="flex w-full items-center justify-end gap-1.5 pr-4 tablet:pr-9">
        <Button
          variant="icon-secondary"
          size="icon-xl"
          shape="pill"
          onClick={scrollPrev}
          disabled={!canScrollPrev}
        >
          <ChevronLeftIcon />
        </Button>
        <Button
          variant="icon-secondary"
          size="icon-xl"
          shape="pill"
          onClick={scrollNext}
          disabled={!canScrollNext}
        >
          <ChevronRightIcon />
        </Button>
      </div>
    </div>
  );
};
