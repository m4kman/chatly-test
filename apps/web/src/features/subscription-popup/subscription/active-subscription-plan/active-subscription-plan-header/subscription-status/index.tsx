import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

import { getSubscriptionStatus } from '@/utils/subscription';

interface SubscriptionStatusProps {
  isActive: boolean;
  isFailed: boolean;
  isPastDue: boolean;
  isCancelled: boolean;
}

export const SubscriptionStatus: FC<SubscriptionStatusProps> = ({
  isActive,
  isFailed,
  isPastDue,
  isCancelled,
}) => {
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-lg px-1.5 py-0.5 text-center text-label-sm font-medium transition-colors duration-500',
        {
          'bg-surface-success text-success': isActive && !isCancelled,
          'bg-surface-critical text-critical': isFailed,
          'bg-surface-warning text-warning': isPastDue,
          'bg-fill-secondary text-secondary': isCancelled && isActive,
        }
      )}
    >
      {getSubscriptionStatus({ isActive, isFailed, isPastDue, isCancelled })}
    </div>
  );
};
