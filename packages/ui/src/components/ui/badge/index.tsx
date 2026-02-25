import type { BadgeProps } from './badge.types';
import { cn } from '@repo/ui/cn';
import { badgeVariants } from './badge.utils';

const Badge = ({
  className,
  variant,
  disabled,
  size,
  ...props
}: BadgeProps) => {
  return (
    <div
      className={cn(badgeVariants({ variant, disabled, size }), className)}
      {...props}
    />
  );
};

export { Badge };
