import type { FC } from 'react';
import type { ModelUsecase } from '@/types/strapi/cluster-pages/cluster-page-components';
import { Button } from '@repo/ui/button';
import Link from 'next/link';

import { Streamdown } from 'streamdown';
import { useCarousel } from '@/hooks/use-carousel';

import { CarouselMedia } from './carousel-media';
import { CarouselNavigation } from './carousel-navigation';
import { useUsecasesCarousel } from './use-usecases-carousel';
import { USE_CASE_CAROUSEL_CONSTANTS } from './usecases-carousel-constants';
import {
  EMBLA_CAROUSEL_OPTIONS,
  EMBLA_CAROUSEL_PLUGINS,
} from './usecases-carousel.constants';

interface UsecasesCarouselProps {
  usecases: ModelUsecase[];
  shouldUseImages: boolean;
}

export const UsecasesCarousel: FC<UsecasesCarouselProps> = ({
  usecases,
  shouldUseImages,
}) => {
  const { emblaRef, selectedIndex, scrollPrev, scrollNext, emblaApi } =
    useCarousel(EMBLA_CAROUSEL_OPTIONS, EMBLA_CAROUSEL_PLUGINS);

  const { nextModelName, progress, imageSrc, videoSrc } = useUsecasesCarousel({
    usecases,
    selectedIndex,
    emblaApi,
  });

  return (
    <div className="relative flex w-full flex-col items-center gap-4">
      <CarouselMedia
        shouldUseImages={shouldUseImages}
        video={videoSrc ?? ''}
        image={imageSrc ?? ''}
        title={usecases[selectedIndex].heading}
      />
      <div className="flex w-full flex-col items-center gap-9 desktop-sm:gap-7 desktop:gap-8">
        <div className="sr-only" ref={emblaRef}>
          <div className="flex">
            {usecases.map((usecase) => (
              <div key={usecase.id} className="min-w-0 flex-[0_0_100%]">
                {usecase.heading}
              </div>
            ))}
          </div>
        </div>
        {usecases.length > 1 && (
          <CarouselNavigation
            scrollPrev={scrollPrev}
            scrollNext={scrollNext}
            nextModelName={nextModelName}
            usecaseItems={usecases}
            selectedIndex={selectedIndex}
            onClickItem={(index) => emblaApi?.scrollTo(index)}
            progress={progress}
          />
        )}
        <Streamdown
          key={usecases[selectedIndex].id}
          components={USE_CASE_CAROUSEL_CONSTANTS}
        >
          {usecases[selectedIndex].description}
        </Streamdown>
        <Button
          asChild
          shape="pill"
          variant="primary"
          size="xl"
          className="hidden tablet:block"
        >
          <Link href={usecases[selectedIndex].buttonUrl}>
            {usecases[selectedIndex].buttonText}
          </Link>
        </Button>
      </div>
    </div>
  );
};
