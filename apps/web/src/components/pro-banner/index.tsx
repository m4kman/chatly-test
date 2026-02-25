import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

/**
 * ProBanner component displays a banner with a "Pro" label.
 *
 * @returns {JSX.Element} The rendered ProBanner component.
 */
export const ProBanner: FC<PropsWithClassName> = ({ className }) => (
  <div
    className={cn(
      'flex items-center rounded-md bg-fill-secondary px-1.5',
      className
    )}
  >
    <span className="text-label-xs font-semibold text-brand">Pro</span>
  </div>
);
