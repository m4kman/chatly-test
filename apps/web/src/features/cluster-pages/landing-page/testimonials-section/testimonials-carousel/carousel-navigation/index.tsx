import type { FC } from 'react';
import { ChevronLeftIcon } from '@repo/icons/chevron-left';
import { ChevronRightIcon } from '@repo/icons/chevron-right';
import { Button } from '@repo/ui/button';

interface CarouselNavigationProps {
  scrollNext: () => void;
  scrollPrev: () => void;
}

export const CarouselNavigation: FC<CarouselNavigationProps> = ({
  scrollNext,
  scrollPrev,
}) => (
  <>
    <div className="absolute top-1/2 right-0 z-10 -translate-y-1/2 transform">
      <Button
        variant="secondary"
        size="icon-lg"
        className="rounded-full"
        onClick={scrollNext}
      >
        <ChevronRightIcon />
      </Button>
    </div>
    <div className="absolute top-1/2 left-0 z-10 -translate-y-1/2 transform">
      <Button
        variant="secondary"
        size="icon-lg"
        className="rounded-full"
        onClick={scrollPrev}
      >
        <ChevronLeftIcon />
      </Button>
    </div>
  </>
);
