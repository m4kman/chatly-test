'use client';

import type { LinkButtonProps } from './link-button.interface';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@repo/ui/cn';
import Link from 'next/link';

import { linkButtonVariants } from './link-button.utils';

export const LinkButton = ({
  ref,
  className,
  variant,
  size,
  href,
  target,
  rel,
  asChild = false,
  children,
  startSlot,
  endSlot,
  ...props
}: LinkButtonProps & { ref?: React.RefObject<HTMLAnchorElement | null> }) => {
  const Comp = asChild ? Slot : Link;
  return (
    <Comp
      className={cn(linkButtonVariants({ variant, size, className }))}
      href={href ?? ''}
      target={target}
      rel={rel}
      ref={ref}
      {...props}
    >
      {startSlot && <span className="relative">{startSlot}</span>}
      <span className="relative">{children}</span>
      {endSlot && <span className="relative">{endSlot}</span>}
    </Comp>
  );
};

LinkButton.displayName = 'LinkButton';
