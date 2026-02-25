import type { SubscriptionOffering } from '@repo/types/remote-config';
import type { FC } from 'react';

import { SubscriptionOfferingHeader } from './subscription-items-offering-header';
import { SubscriptionOfferingItem } from './subscription-items-offering-item';

interface SubscriptionItemsOfferingsProps {
  offerings: SubscriptionOffering[];
}

export const SubscriptionItemsOfferings: FC<
  SubscriptionItemsOfferingsProps
> = ({ offerings }) => {
  return (
    <div className="flex w-full flex-col gap-12">
      <SubscriptionOfferingHeader />
      <div className="grid grid-cols-1 items-center justify-center gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
        {offerings.map((offering) => (
          <SubscriptionOfferingItem
            key={offering.heading}
            offering={offering}
          />
        ))}
      </div>
    </div>
  );
};
