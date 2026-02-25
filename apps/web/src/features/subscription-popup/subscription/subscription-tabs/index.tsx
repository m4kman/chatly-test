import type { DiscountPercentages } from '@repo/types/remote-config';
import type { FC } from 'react';
import { BillingInterval } from '@repo/constants/subscription';
import { Badge } from '@repo/ui/badge';
import { AnimatedTabsTrigger, Tabs, TabsList } from '@repo/ui/tabs';

interface SubscriptionTabsProps {
  billingIntervalTab: BillingInterval;
  handleTabChange: (tab: BillingInterval) => void;
  discountPercentages: DiscountPercentages;
}

export const SubscriptionTabs: FC<SubscriptionTabsProps> = ({
  billingIntervalTab,
  handleTabChange,
  discountPercentages,
}) => {
  return (
    <div className="relative overflow-visible">
      <Tabs defaultValue={billingIntervalTab}>
        <TabsList className="relative gap-1 rounded-full border-[1.5px] border-primary p-1">
          {Object.values(BillingInterval).map((interval) => (
            <AnimatedTabsTrigger
              key={interval}
              value={interval}
              className="w-24 rounded-full border-none capitalize"
              onClick={() => handleTabChange(interval)}
              layoutId="subscription-popup-tabs"
              isActive={billingIntervalTab === interval}
              variant="secondary-variant"
            >
              {interval}
            </AnimatedTabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      {discountPercentages[BillingInterval.MONTHLY] !== 0 && (
        <Badge
          className="absolute -top-3 right-[252px] z-10 translate-x-1/2"
          variant="brand-on-image"
        >
          -{discountPercentages[BillingInterval.MONTHLY]}%
        </Badge>
      )}
      <Badge
        className="absolute -top-3 right-[52px] z-10 translate-x-1/2"
        variant="brand-on-image"
      >
        -{discountPercentages[BillingInterval.YEARLY]}%
      </Badge>
      <Badge
        className="absolute -top-3 right-[154px] z-10 translate-x-1/2"
        variant="brand-on-image"
      >
        -{discountPercentages[BillingInterval.QUARTERLY]}%
      </Badge>
    </div>
  );
};
