import type { FC } from 'react';
import type { ModelUsecase } from '@/types/strapi/cluster-pages/cluster-page-components';
import { ChevronLeftIcon } from '@repo/icons/chevron-left';
import { ChevronRightIcon } from '@repo/icons/chevron-right';
import { Button } from '@repo/ui/button';

import { cn } from '@repo/ui/cn';

interface CarouselNavigationProps {
  scrollPrev: () => void;
  scrollNext: () => void;
  nextModelName: string;
  usecaseItems: ModelUsecase[];
  selectedIndex: number;
  onClickItem: (index: number) => void;
  progress: number;
}

export const CarouselNavigation: FC<CarouselNavigationProps> = ({
  scrollPrev,
  scrollNext,
  nextModelName,
  usecaseItems,
  selectedIndex,
  onClickItem,
  progress,
}) => {
  return (
    <div className="flex w-full max-w-[1856px] items-center justify-between gap-4 laptop:gap-12">
      <Button
        variant="primary"
        className="flex size-9 items-center justify-center rounded-full p-0 laptop:size-11"
        onClick={scrollPrev}
      >
        <ChevronLeftIcon />
      </Button>
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-body-xs font-medium text-primary">
          (Up Next {nextModelName})
        </span>
        <div className="flex items-center gap-2">
          {usecaseItems.map((usecase, index) => (
            <button
              type="button"
              key={usecase.id}
              className={cn('relative size-3 rounded-full bg-primary', {
                'w-[60px]': index === selectedIndex,
              })}
              onClick={() => onClickItem(index)}
            >
              {index === selectedIndex && (
                <div
                  className="absolute top-0 left-0 h-3 rounded-xl bg-fill-brand"
                  style={{ width: `${progress * 100}%` }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
      <Button
        variant="primary"
        className="flex size-9 items-center justify-center rounded-full p-0 laptop:size-11"
        onClick={scrollNext}
      >
        <ChevronRightIcon />
      </Button>
    </div>
  );
};
