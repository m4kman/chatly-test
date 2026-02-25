'use client';

import type { ComponentPropsWithoutRef, ComponentRef } from 'react';
import { cn } from '@repo/ui/cn';
import { Progress as ProgressPrimitive } from 'radix-ui';

import * as React from 'react';

export const Progress = ({
  ref,
  className,
  value,
  ...props
}: ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> & {
  ref?: React.RefObject<ComponentRef<typeof ProgressPrimitive.Root> | null>;
}) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      'relative h-2 w-full overflow-hidden rounded-full bg-primary/20',
      className
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="size-full flex-1 bg-primary transition-all"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
);
Progress.displayName = ProgressPrimitive.Root.displayName;
