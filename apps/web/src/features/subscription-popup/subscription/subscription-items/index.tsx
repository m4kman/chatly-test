import type { BillingInterval } from '@repo/constants/subscription';
import type { DiscountPercentages } from '@repo/types/remote-config';
import type {
  RevenueCatProduct,
  StripePrice,
  SubscriptionPlanItemLabel,
  SubscriptionPlanItemType,
} from '@repo/types/subscription';
import type { FC } from 'react';
import { ArrowRight } from '@repo/icons/arrow-right';
import { cn } from '@repo/ui/cn';
import { Switch } from '@repo/ui/switch';

import { LinkButton } from '@/components/link-button';
import { getCurrentPlanComparison } from '@/utils/subscription';

import { SubscriptionItem } from './subscription-item';

interface AllSubscriptionItemsProps {
  data: Record<BillingInterval, SubscriptionPlanItemType[]> | undefined;
  billingIntervalTab: BillingInterval;
  subscribedPriceItem: StripePrice | RevenueCatProduct | undefined;
  isStripeFailed: boolean;
  isPendingPlanChange: boolean;
  pendingPriceItemId: number | null | undefined;
  isStripePastDue: boolean;
  getOnClickHandler: (
    currentPriceItem: SubscriptionPlanItemType,
    labelWithoutFail: SubscriptionPlanItemLabel
  ) => () => Promise<void>;
  hasExistingRevenueCatSubscription: boolean;
  scrollToPlanFeaturesComparison: () => void;
  isLandingPage: boolean;
  discountPercentages: DiscountPercentages;
  shouldApplyDiscount?: boolean;
  isTeamPlan: boolean;
  onPlanTypeToggle: (checked: boolean) => void;
}

export const AllSubscriptionItems: FC<AllSubscriptionItemsProps> = ({
  data,
  billingIntervalTab,
  subscribedPriceItem,
  isStripeFailed,
  isPendingPlanChange,
  pendingPriceItemId,
  isStripePastDue,
  getOnClickHandler,
  hasExistingRevenueCatSubscription,
  scrollToPlanFeaturesComparison,
  isLandingPage,
  discountPercentages,
  shouldApplyDiscount,
  isTeamPlan,
  onPlanTypeToggle,
}) => {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-5 rounded-3xl bg-surface px-4 py-5">
      <div className="flex items-center gap-3">
        <span
          className={cn('text-body-md font-medium', {
            'text-tertiary': !isTeamPlan,
            'text-primary': isTeamPlan,
          })}
        >
          Individual
        </span>
        <Switch
          checked={isTeamPlan}
          onCheckedChange={onPlanTypeToggle}
          size="md"
        />
        <span
          className={cn('text-body-md font-medium', {
            'text-primary': isTeamPlan,
            'text-tertiary': !isTeamPlan,
          })}
        >
          Teams
        </span>
      </div>
      <div className="flex w-full max-w-[1184px] flex-col items-center justify-center gap-4 desktop-sm:flex-row">
        {data?.[billingIntervalTab]?.map((currentPriceItem, index) => {
          const isPending =
            isPendingPlanChange && pendingPriceItemId === currentPriceItem.id;

          const { to, label: labelWithoutFail } = getCurrentPlanComparison(
            currentPriceItem,
            hasExistingRevenueCatSubscription ? undefined : subscribedPriceItem,
            isPending
          );

          const label =
            (isStripeFailed || isStripePastDue) &&
            labelWithoutFail === 'Subscribed'
              ? 'Pay Invoice'
              : labelWithoutFail;
          const isDisabled =
            isStripePastDue ||
            isPendingPlanChange ||
            hasExistingRevenueCatSubscription ||
            currentPriceItem.id === subscribedPriceItem?.id;

          return (
            <SubscriptionItem
              btnText={label}
              subscriptionPlan={currentPriceItem}
              index={index}
              key={currentPriceItem.stripePriceId}
              to={isStripeFailed ? undefined : to}
              isDisabled={isDisabled}
              onClickHandler={getOnClickHandler(
                currentPriceItem,
                labelWithoutFail
              )}
              hasExistingRevenueCatSubscription={
                hasExistingRevenueCatSubscription
              }
              monthlyPrice={
                data.monthly?.find(
                  (item) => item.name === currentPriceItem.name
                )?.price || 0
              }
              discountPercentages={discountPercentages}
              shouldApplyDiscount={shouldApplyDiscount}
            />
          );
        })}
      </div>
      {!isLandingPage && (
        <LinkButton
          variant="primary"
          size="sm"
          onClick={scrollToPlanFeaturesComparison}
          endSlot={<ArrowRight />}
        >
          See detailed comparison
        </LinkButton>
      )}
    </div>
  );
};
