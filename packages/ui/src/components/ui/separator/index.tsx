'use client';

import type { ComponentPropsWithoutRef, ComponentRef } from 'react';
import { cn } from '@repo/ui/cn';
import { Separator as SeparatorPrimitive } from 'radix-ui';

import * as React from 'react';

export const Separator = ({
  ref,
  className,
  orientation = 'horizontal',
  decorative = true,
  ...props
}: ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root> & {
  ref?: React.RefObject<ComponentRef<typeof SeparatorPrimitive.Root> | null>;
}) => (
  <SeparatorPrimitive.Root
    ref={ref}
    decorative={decorative}
    orientation={orientation}
    className={cn(
      'shrink-0 bg-fill-secondary',
      orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
      className
    )}
    {...props}
  />
);
Separator.displayName = SeparatorPrimitive.Root.displayName;
