import type { DiscountPercentages } from '@repo/types/remote-config';
import type { FC } from 'react';
import { BillingInterval } from '@repo/constants/subscription';
import { Badge } from '@repo/ui/badge';
import { cn } from '@repo/ui/cn';
import { AnimatedTabsTrigger, Tabs, TabsList } from '@repo/ui/tabs';

interface SubscriptionLimitModalTabsProps {
  activeTab: BillingInterval;
  handleTabChange: (tab: BillingInterval) => void;
  discountPercentages: DiscountPercentages;
  isBasicToStandardModal?: boolean;
  isImageGenLimitModal?: boolean;
}

export const SubscriptionLimitModalTabs: FC<
  SubscriptionLimitModalTabsProps
> = ({
  activeTab,
  handleTabChange,
  discountPercentages,
  isBasicToStandardModal,
  isImageGenLimitModal,
}) => {
  return (
    <div className="relative flex w-full items-center justify-center overflow-visible">
      <Tabs defaultValue={activeTab}>
        <TabsList className="relative gap-1 rounded-full border-[1.5px] border-secondary p-1">
          {Object.values(BillingInterval).map((interval) => (
            <AnimatedTabsTrigger
              key={interval}
              value={interval}
              className="w-24 rounded-full border-none capitalize"
              onClick={() => handleTabChange(interval)}
              layoutId="subscription-popup-tabs"
              variant="secondary-variant"
              isActive={activeTab === interval}
            >
              {interval}
            </AnimatedTabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      {discountPercentages[BillingInterval.MONTHLY] !== 0 && (
        <Badge
          className={cn(`absolute -top-3 z-10 translate-x-1/2`, {
            'right-0': isBasicToStandardModal,
            'right-[272px] tablet:right-[277px] laptop:right-[288px]':
              isImageGenLimitModal,
          })}
          variant="brand-on-surface"
        >
          -{discountPercentages[BillingInterval.MONTHLY]}%
        </Badge>
      )}
      <Badge
        className={cn(`absolute -top-3 z-10 translate-x-1/2`, {
          'right-16': isBasicToStandardModal,
          'right-[97px] tablet:right-[80px] laptop:right-[90px]':
            isImageGenLimitModal,
        })}
        variant="brand-on-surface"
      >
        -{discountPercentages[BillingInterval.YEARLY]}%
      </Badge>
      <Badge
        className={cn(`absolute -top-3 z-10 translate-x-1/2`, {
          'right-[168px]': isBasicToStandardModal,
          'right-[196px] tablet:right-[180px] laptop:right-[190px]':
            isImageGenLimitModal,
        })}
        variant="brand-on-surface"
      >
        -{discountPercentages[BillingInterval.QUARTERLY]}%
      </Badge>
    </div>
  );
};
