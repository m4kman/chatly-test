import type { FC } from 'react';
import type { SolutionsSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { cn } from '@repo/ui/cn';
import { Chip } from '@/components/chip';
import { useCarousel } from '@/hooks/use-carousel';

import { CarouselMedia } from './carousel-media';
import { CarouselNavigation } from './carousel-navigation';

interface SolutionsCarouselProps {
  solutions: SolutionsSection['solutions'];
  isAiToolsPage?: boolean;
}

export const SolutionsCarousel: FC<SolutionsCarouselProps> = ({
  solutions,
  isAiToolsPage = false,
}) => {
  const { emblaRef, selectedIndex, scrollPrev, scrollNext, emblaApi } =
    useCarousel({
      loop: true,
      align: 'center',
    });

  return (
    <div className="flex w-full flex-col items-center justify-center gap-6 laptop:gap-10">
      <div className="relative w-full overflow-hidden">
        <div className="w-full overflow-hidden" ref={emblaRef}>
          <div className="flex w-full items-center gap-4">
            {solutions?.map((item, index) => (
              <div
                className="relative flex items-center justify-center"
                // eslint-disable-next-line react/no-array-index-key
                key={index}
              >
                {index === selectedIndex ? (
                  <p
                    key={selectedIndex}
                    className={cn(
                      'mx-0 animate-zoom-in text-center font-bold whitespace-nowrap text-primary laptop:mx-4',
                      {
                        'text-heading-sm tablet:text-display-xs': isAiToolsPage,
                        'text-heading-lg tablet:text-heading-2xl laptop:text-heading-xl':
                          !isAiToolsPage,
                      }
                    )}
                  >
                    {item.title}
                  </p>
                ) : (
                  <Chip.Root
                    className={cn('w-fit rounded-full bg-fill-secondary', {
                      'ml-4': index === 0,
                      'mr-4': index === solutions.length - 1,
                    })}
                    size="lg"
                    onClick={() => emblaApi?.scrollTo(index)}
                  >
                    {item.title}
                  </Chip.Root>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-8 laptop:gap-16">
        <CarouselNavigation
          scrollPrev={scrollPrev}
          scrollNext={scrollNext}
          subtitle={solutions[selectedIndex].subtitle}
        />
        <CarouselMedia
          video={solutions[selectedIndex].video.url}
          image={solutions[selectedIndex].image.url}
          title={solutions[selectedIndex].title}
        />
      </div>
    </div>
  );
};
