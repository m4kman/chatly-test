import type { ScrollShadowProps } from '@nextui-org/scroll-shadow';
import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import { ScrollShadow } from '@nextui-org/scroll-shadow';
import { ChevronLeftIcon } from '@repo/icons/chevron-left';
import { ChevronRightIcon } from '@repo/icons/chevron-right';

import { cn } from '@repo/ui/cn';
import { horizontalShadow } from './scroll-shadow-wrapper.constants';
import { useHorizontalScrollShadowWrapper } from './use-horizontal-scroll-shadow-wrapper';

export const HorizontalScrollShadowWrapper: FC<
  PropsWithChildren<
    Omit<ScrollShadowProps, 'onVisibilityChange' | 'visibility' | 'orientation'>
  >
> = ({ children, className, ...props }) => {
  const {
    visibility,
    setVisibility,
    scrollContainerRef,
    handleScrollButtonClick,
  } = useHorizontalScrollShadowWrapper();

  return (
    <div className="relative w-full">
      {(visibility === 'left' || visibility === 'both') && (
        <button
          type="button"
          onClick={() => handleScrollButtonClick('left')}
          className="absolute top-0 bottom-0 -left-6 flex items-center"
          aria-label="Scroll left"
        >
          <ChevronLeftIcon className="size-6 text-primary" />
        </button>
      )}

      <ScrollShadow
        ref={scrollContainerRef}
        onVisibilityChange={(changedVisibility) =>
          setVisibility(changedVisibility)
        }
        visibility={visibility}
        orientation="horizontal"
        className={cn(
          'scrollbar-none overflow-x-auto',
          className,
          horizontalShadow
        )}
        {...props}
      >
        {children}
      </ScrollShadow>

      {(visibility === 'right' || visibility === 'both') && (
        <button
          type="button"
          onClick={() => handleScrollButtonClick('right')}
          className="absolute top-0 -right-6 bottom-0 flex items-center"
          aria-label="Scroll right"
        >
          <ChevronRightIcon className="size-6 text-primary" />
        </button>
      )}
    </div>
  );
};
