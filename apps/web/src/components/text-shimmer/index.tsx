'use client';

import { cn } from '@repo/ui/cn';

export type TextShimmerProps = {
  as?: string;
  duration?: number;
  spread?: number;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>;

export const TextShimmer = ({
  as = 'span',
  className,
  duration = 4,
  spread = 20,
  children,
  ...props
}: TextShimmerProps) => {
  const dynamicSpread = Math.min(Math.max(spread, 5), 45);
  const Component = as as React.ElementType;

  return (
    <Component
      className={cn(
        'bg-size-[200%_auto] bg-clip-text font-medium text-transparent',
        'animate-shimmer',
        className
      )}
      style={{
        backgroundImage: `linear-gradient(to right, rgb(var(--content-tertiary)) ${50 - dynamicSpread}%, rgb(var(--content-primary)) 50%, rgb(var(--content-tertiary)) ${50 + dynamicSpread}%)`,
        animationDuration: `${duration}s`,
      }}
      {...props}
    >
      {children}
    </Component>
  );
};
