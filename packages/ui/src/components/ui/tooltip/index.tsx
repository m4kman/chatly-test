'use client';

import type { ComponentPropsWithoutRef, RefObject } from 'react';
import type { WithTooltipProps } from './tooltip.types';
import type { TooltipContentVariantsProps } from './tooltip.utils';

import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cn } from '@repo/ui/cn';
import { tooltipContentVariants } from './tooltip.utils';

const TooltipProvider = TooltipPrimitive.Provider;

const Tooltip = TooltipPrimitive.Root;

const TooltipTrigger = TooltipPrimitive.Trigger;

const TooltipArrow = TooltipPrimitive.Arrow;

interface TooltipContentProps
  extends
    ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>,
    TooltipContentVariantsProps {}

const TooltipContent = ({
  ref,
  className,
  sideOffset = 4,
  size,
  ...props
}: TooltipContentProps & {
  ref?: RefObject<HTMLDivElement | null>;
}) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(tooltipContentVariants({ size }), className)}
    {...props}
  />
);
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

const WithTooltip = ({
  ref,
  children,
  content,
  tooltipContentProps = {},
  tooltipTriggerProps = {},
  tooltipProps = {},
  arrowProps = {},
  showArrow,
  className,
  size,
}: WithTooltipProps & { ref?: RefObject<HTMLDivElement | null> }) => {
  return (
    <Tooltip {...tooltipProps}>
      <TooltipTrigger asChild {...tooltipTriggerProps} className={className}>
        <div ref={ref}>{children}</div>
      </TooltipTrigger>
      <TooltipContent size={size} {...tooltipContentProps}>
        {content}
        {showArrow && (
          <TooltipArrow
            {...arrowProps}
            className={cn('fill-black dark:fill-white', arrowProps.className)}
          />
        )}
      </TooltipContent>
    </Tooltip>
  );
};
WithTooltip.displayName = 'WithTooltip';

export {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  WithTooltip,
};
