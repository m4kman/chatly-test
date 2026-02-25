'use client';

import type { VariantProps } from 'class-variance-authority';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@repo/ui/cn';
import { motion } from 'motion/react';

import * as React from 'react';

import {
  segmentedControlsTriggerVariants,
  segmentedControlsVariants,
} from './segmented-controls.utils';

const SegmentedControls = TabsPrimitive.Root;

/**
 * To achieve the `secondary-variant` design, use:
 *   - `listVariant="primary"`
 *   - `tabVariant="secondary"`
 *
 * This combination will render the segmented controls with the correct appearance
 * as specified in the design system for the `secondary-variant`.
 */

const SegmentedControlsList = ({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof segmentedControlsVariants>) => (
  <TabsPrimitive.List
    className={cn(segmentedControlsVariants({ variant, size }), className)}
    {...props}
  />
);

interface SegmentedControlsTriggerProps
  extends
    React.ComponentProps<typeof TabsPrimitive.Trigger>,
    VariantProps<typeof segmentedControlsTriggerVariants> {
  startSlot?: ReactNode;
  endSlot?: ReactNode;
}

const SegmentedControlsTrigger = ({
  className,
  size,
  variant,
  children,
  startSlot,
  endSlot,
  ...props
}: SegmentedControlsTriggerProps) => (
  <TabsPrimitive.Trigger
    className={cn(
      'group relative inline-flex items-center justify-center whitespace-nowrap transition-all duration-500 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
      segmentedControlsTriggerVariants({ size, variant }),
      className
    )}
    {...props}
  >
    {startSlot && <span className="relative">{startSlot}</span>}
    <span className="relative">{children}</span>
    {endSlot && <span className="relative">{endSlot}</span>}
  </TabsPrimitive.Trigger>
);

export interface SegmentedControlsAnimatedTriggerProps
  extends
    React.ComponentProps<typeof TabsPrimitive.Trigger>,
    VariantProps<typeof segmentedControlsTriggerVariants> {
  layoutId: string;
  isActive: boolean;
  activeProps?: ComponentPropsWithoutRef<typeof motion.span>;
  startSlot?: ReactNode;
  endSlot?: ReactNode;
}

const SegmentedControlsAnimatedTrigger = ({
  className,
  children,
  isActive = false,
  layoutId,
  size,
  variant,
  activeProps = {},
  startSlot,
  endSlot,
  ...props
}: SegmentedControlsAnimatedTriggerProps) => {
  const { className: activeClassName, ...restActiveProps } = activeProps;
  return (
    <TabsPrimitive.Trigger
      className={cn(
        'group relative inline-flex flex-col items-center justify-center whitespace-nowrap transition-all duration-300 focus-visible:outline-none disabled:opacity-50',
        segmentedControlsTriggerVariants({ size, variant }),
        className
      )}
      {...props}
    >
      {isActive && (
        <motion.span
          layoutId={layoutId}
          transition={{
            type: 'spring',
            bounce: 0.1,
            duration: 0.6,
          }}
          style={{ originY: '0px' }}
          data-state={isActive ? 'active' : 'inactive'}
          {...restActiveProps}
          className={cn(
            'absolute inset-0 rounded-full',
            segmentedControlsTriggerVariants({ variant, size }),
            activeClassName
          )}
        />
      )}

      <span
        className={cn('relative z-10 flex items-center justify-center', {
          'gap-1': size === 'sm',
          'gap-1.5': size === 'md',
        })}
      >
        {startSlot && <span>{startSlot}</span>}
        <span>{children}</span>
        {endSlot && <span>{endSlot}</span>}
      </span>
    </TabsPrimitive.Trigger>
  );
};

const SegmentedControlsContent = ({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) => (
  <TabsPrimitive.Content
    className={cn('focus:outline-none', className)}
    {...props}
  />
);

export {
  SegmentedControls,
  SegmentedControlsAnimatedTrigger,
  SegmentedControlsContent,
  SegmentedControlsList,
  SegmentedControlsTrigger,
  type SegmentedControlsTriggerProps,
};
