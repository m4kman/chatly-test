'use client';

import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { cn } from '@repo/ui/cn';
import { usePathname } from 'next/navigation';

import { Divider } from '@/components/divider';

export const SubscriptionOfferingHeader = () => {
  const pathname = usePathname();
  const isLandingPage = pathname === ABSOLUTE_ROUTES.LANDING_PAGE;
  return (
    <div className="flex w-full items-center gap-6">
      <p
        className={cn(
          'text-body-md font-medium whitespace-nowrap text-primary',
          {
            'text-brand': isLandingPage,
          }
        )}
      >
        WHAT&apos;S INCLUDED
      </p>
      <Divider className="border-secondary" />
    </div>
  );
};
