import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

interface SubscriptionHeaderProps {
  title?: string;
  description?: string;
  isLandingPage?: boolean;
}

export const SubscriptionHeader: FC<SubscriptionHeaderProps> = ({
  title,
  description,
  isLandingPage = false,
}) => {
  return (
    <div
      className={cn('flex w-full flex-col items-center justify-center', {
        'gap-3 tablet:gap-4': isLandingPage,
      })}
    >
      <h2
        className={cn(
          'w-full text-center text-heading-md font-medium text-primary tablet:text-heading-lg',
          {
            'text-heading-sm font-semibold tablet:text-heading-lg desktop-sm:text-display-xs':
              isLandingPage,
          }
        )}
      >
        {title ?? 'Purchase a Subscription'}
      </h2>
      <p
        className={cn('w-full text-center text-body-sm text-tertiary', {
          'text-body-xs text-secondary tablet:text-body-md desktop-sm:text-heading-xs':
            isLandingPage,
        })}
      >
        {description ??
          `Get access to pro features, advance AI models and more generations`}
      </p>
    </div>
  );
};
