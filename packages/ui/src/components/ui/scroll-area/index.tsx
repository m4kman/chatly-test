'use client';

import type { ComponentPropsWithoutRef, ComponentRef } from 'react';
import type { ScrollBarVariantsProps } from './scroll-area.utils';
import { cn } from '@repo/ui/cn';

import { ScrollArea as ScrollAreaPrimitive } from 'radix-ui';
import * as React from 'react';
import { scrollBarVariants } from './scroll-area.utils';

const ScrollBar = ({
  ref,
  className,
  orientation = 'vertical',
  size,
  ...props
}: ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar> & {
  ref?: React.RefObject<ComponentRef<
    typeof ScrollAreaPrimitive.ScrollAreaScrollbar
  > | null>;
  size?: ScrollBarVariantsProps['size'];
}) => (
  <ScrollAreaPrimitive.ScrollAreaScrollbar
    ref={ref}
    orientation={orientation}
    className={cn(scrollBarVariants({ orientation, size }), className)}
    {...props}
  >
    <ScrollAreaPrimitive.ScrollAreaThumb className="relative flex-1 rounded-full bg-fill-secondary-active" />
  </ScrollAreaPrimitive.ScrollAreaScrollbar>
);
ScrollBar.displayName = ScrollAreaPrimitive.ScrollAreaScrollbar.displayName;

const ScrollArea = ({
  ref,
  className,
  children,
  size,
  ...props
}: ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root> & {
  ref?: React.RefObject<ComponentRef<typeof ScrollAreaPrimitive.Root> | null>;
  size?: ScrollBarVariantsProps['size'];
}) => (
  <ScrollAreaPrimitive.Root
    ref={ref}
    className={cn('relative overflow-hidden', className)}
    {...props}
  >
    <ScrollAreaPrimitive.Viewport className="h-full w-full rounded-[inherit]">
      {children}
    </ScrollAreaPrimitive.Viewport>
    <ScrollBar size={size} />
    <ScrollAreaPrimitive.Corner />
  </ScrollAreaPrimitive.Root>
);
ScrollArea.displayName = ScrollAreaPrimitive.Root.displayName;

export { ScrollArea, ScrollBar };
