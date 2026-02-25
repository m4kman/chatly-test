'use client';

import type { ComponentProps } from 'react';
import type { SwitchVariants } from './switch.utils';

import { cn } from '@repo/ui/cn';
import { Switch as SwitchPrimitive } from 'radix-ui';
import { switchThumbVariants, switchVariants } from './switch.utils';

export interface SwitchProps
  extends ComponentProps<typeof SwitchPrimitive.Root>, SwitchVariants {
  animate?: boolean;
  thumbClassName?: string;
}

const Switch = ({
  className,
  size,
  animate = true,
  thumbClassName,
  ...props
}: SwitchProps) => {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(switchVariants({ size }), className)}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        data-animate={animate}
        className={cn(switchThumbVariants({ size }), thumbClassName)}
      />
    </SwitchPrimitive.Root>
  );
};

export { Switch };
