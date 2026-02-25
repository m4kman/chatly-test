import type { HTMLAttributes, RefObject } from 'react';
import { DOM_ELEMENT_IDS } from '@repo/constants/dom';
import { cn } from '@repo/ui/cn';

interface MasonryProps extends HTMLAttributes<HTMLDivElement> {
  virtualizedContainerRef: RefObject<HTMLDivElement | null>;
}

export const Masonry = ({
  className,
  children,
  virtualizedContainerRef,
  ...divProps
}: MasonryProps) => {
  return (
    <div className={cn('flex size-full flex-col items-stretch', className)}>
      <div
        ref={virtualizedContainerRef}
        id={DOM_ELEMENT_IDS.INSPIRATION_BODY}
        className={cn('relative w-full', className)}
        {...divProps}
      >
        {children}
      </div>
      <div className="h-32 w-full shrink-0" />
    </div>
  );
};
