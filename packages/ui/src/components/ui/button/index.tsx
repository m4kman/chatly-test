'use client';

import type { ButtonProps } from './button.interface';
import { cn } from '@repo/ui/cn';

import { Slot as SlotPrimitive } from 'radix-ui';
import { buttonVariants } from './button.utils';

export { buttonVariants } from './button.utils';
export type { ButtonVariantProps } from './button.utils';

export const Button = ({
  ref,
  className,
  variant,
  size,
  shape,
  active,
  asChild = false,
  ...props
}: ButtonProps) => {
  const Comp = asChild ? SlotPrimitive.Slot : 'button';
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, shape, className }))}
      data-active={active}
      ref={ref}
      {...props}
    />
  );
};

Button.displayName = 'Button';
