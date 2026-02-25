'use client';

import type { ComponentPropsWithoutRef, ElementRef, ReactNode } from 'react';
import type {
  TabsListVariantsProps,
  TabsTriggerVariantsProps,
} from './tabs.utils';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@repo/ui/cn';

import { HorizontalScrollShadowWrapper } from '@repo/ui/horizontal-scroll-shadow-wrapper';

import { motion } from 'motion/react';
import { tabsListVariants, tabsTriggerVariants } from './tabs.utils';

const Tabs = TabsPrimitive.Root;

const TabsList = ({
  ref,
  className,
  size,
  ...props
}: ComponentPropsWithoutRef<typeof TabsPrimitive.List> &
  TabsListVariantsProps & {
    ref?: React.RefObject<ElementRef<typeof TabsPrimitive.List> | null>;
  }) => {
  return (
    <HorizontalScrollShadowWrapper hideScrollBar size={40}>
      <div className="mx-auto w-full">
        <TabsPrimitive.List
          ref={ref}
          className={cn(tabsListVariants({ size }), className)}
          {...props}
        />
      </div>
    </HorizontalScrollShadowWrapper>
  );
};
TabsList.displayName = TabsPrimitive.List.displayName;

interface TabsTriggerProps
  extends
    ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>,
    TabsTriggerVariantsProps {
  startSlot?: ReactNode | null;
  endSlot?: ReactNode | null;
}

const TabsTrigger = ({
  ref,
  className,
  size,
  variant,
  children,
  startSlot,
  endSlot,
  ...props
}: TabsTriggerProps & {
  ref?: React.RefObject<ElementRef<typeof TabsPrimitive.Trigger> | null>;
}) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      tabsTriggerVariants({ size, variant }),
      'flex-row items-center gap-2',
      className
    )}
    {...props}
  >
    {startSlot && <span className="relative">{startSlot}</span>}
    {children && <span className="relative">{children}</span>}
    {endSlot && <span className="relative">{endSlot}</span>}
  </TabsPrimitive.Trigger>
);
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof TabsPrimitive.Content> & {
  ref?: React.RefObject<ElementRef<typeof TabsPrimitive.Content> | null>;
}) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn('focus-visible:outline-none', className)}
    {...props}
  />
);
TabsContent.displayName = TabsPrimitive.Content.displayName;

export interface AnimatedTabTriggerProps
  extends
    ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>,
    TabsTriggerVariantsProps {
  layoutId: string;
  isActive: boolean;
  activeProps?: ComponentPropsWithoutRef<typeof motion.span>;
  startSlot?: ReactNode | null;
  endSlot?: ReactNode | null;
}

const AnimatedTabsTrigger = ({
  ref,
  className,
  children,
  isActive = false,
  layoutId,
  activeProps = {},
  startSlot,
  endSlot,
  size = 'md',
  variant = 'primary',
  ...props
}: AnimatedTabTriggerProps & {
  ref?: React.RefObject<ElementRef<typeof TabsPrimitive.Trigger> | null>;
}) => {
  const { className: activeClassName, ...restActiveProps } = activeProps;

  const getActiveBackgroundClass = () => {
    switch (variant) {
      case 'brand':
        return 'bg-inverse-fixed text-primary';
      case 'primary':
        return 'bg-surface-elevated text-primary';
      case 'secondary':
        return 'bg-fill-tertiary-active text-primary';
      case 'secondary-variant':
        return 'bg-fill-active text-primary';
      default:
        return 'bg-surface-elevated text-primary';
    }
  };

  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(tabsTriggerVariants({ size, variant }), className)}
      {...props}
    >
      {isActive && (
        <motion.span
          layoutId={layoutId}
          transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
          className={cn(
            'absolute inset-0',
            getActiveBackgroundClass(),
            size === 'sm' && 'rounded-[10px]',
            size === 'md' && 'rounded-xl',
            size === 'lg' && 'rounded-2xl',
            className
          )}
          {...restActiveProps}
        />
      )}

      {startSlot && <span className="relative">{startSlot}</span>}
      <span className="relative">{children}</span>
      {endSlot && <span className="relative">{endSlot}</span>}
    </TabsPrimitive.Trigger>
  );
};

AnimatedTabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

export { AnimatedTabsTrigger, Tabs, TabsContent, TabsList, TabsTrigger };
