import type { FC } from 'react';
import { ChevronLeftIcon } from '@repo/icons/chevron-left';
import { ChevronRightIcon } from '@repo/icons/chevron-right';
import { Button } from '@repo/ui/button';

interface CarouselNavigationProps {
  scrollPrev: () => void;
  scrollNext: () => void;
  subtitle: string;
}

export const CarouselNavigation: FC<CarouselNavigationProps> = ({
  scrollPrev,
  scrollNext,
  subtitle,
}) => {
  return (
    <div className="flex items-center justify-center gap-4 laptop:gap-12">
      <Button
        variant="secondary"
        className="flex size-9 items-center justify-center rounded-full p-0 laptop:size-11"
        onClick={scrollPrev}
      >
        <ChevronLeftIcon />
      </Button>
      <p
        key={subtitle}
        className="max-w-[239px] grow animate-zoom-in text-center text-body-xs text-secondary tablet:max-w-[306px] laptop:max-w-[292px] laptop:text-body-md desktop:max-w-[421px]"
      >
        {subtitle}
      </p>
      <Button
        variant="secondary"
        className="flex size-9 items-center justify-center rounded-full p-0 laptop:size-11"
        onClick={scrollNext}
      >
        <ChevronRightIcon />
      </Button>
    </div>
  );
};
