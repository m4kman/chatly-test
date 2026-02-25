import type { SubscriptionPlanItemLabel } from '@repo/types/subscription';
import type { WithTooltip } from '@repo/ui/tooltip';
import type { ComponentProps } from 'react';
import type { SubscriptionItemProps } from './subscription-item.types';
import { BILLING_INTERVAL_TO_PLAN_NAME_MAP } from '@repo/constants/subscription';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { SubscriptionProductType } from '@repo/types/subscription';

import { formatCompactNumber } from '@repo/utils/numbers';
import { useRouter } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';

import { toast } from '@/components/toast';
import { useIsOrganizationOwner } from '@/hooks/organization/use-is-organization-owner';
import { useUserStoreContext } from '@/stores/user-store';
import { getUtmPlan } from '@/utils/utm';

export const useSubscriptionItem = ({
  onClickHandler,
  to,
  subscriptionPlan,
  discountPercentages,
  shouldApplyDiscount,
}: Pick<
  SubscriptionItemProps,
  | 'onClickHandler'
  | 'to'
  | 'subscriptionPlan'
  | 'discountPercentages'
  | 'shouldApplyDiscount'
>) => {
  const router = useRouter();
  const subscriptionPlansFeatures = useRemoteConfigStoreContext(
    (state) => state.subscriptionPlansFeatures
  );

  const { isUtmPlanBasic } = getUtmPlan();

  const [isLoading, setIsLoading] = useState(false);
  const user = useUserStoreContext((state) => state.user);
  const {
    isOrganizationOwner,
    organizationOwnerTooltipProps,
    organizationOwnerButtonText,
  } = useIsOrganizationOwner();

  const handleButtonClick = async () => {
    setIsLoading(true);
    try {
      await onClickHandler();
      if (to && user) {
        router.push(to, {
          scroll: false,
        });
      }
    } catch {
      toast.error('There was an error processing your request');
    } finally {
      setIsLoading(false);
    }
  };

  const shouldNotShowSubscriptionItem =
    !isUtmPlanBasic &&
    (subscriptionPlan.name === SubscriptionProductType.BASIC ||
      subscriptionPlan.name === SubscriptionProductType.STARTER);

  const revenueCatTooltipProps: Omit<
    ComponentProps<typeof WithTooltip>,
    'children'
  > = {
    content: "Can't switch plan from this platform",
    tooltipContentProps: {
      side: 'top',
      className: 'text-body-sm w-[265px] text-center px-4 py-1',
    },
    showArrow: true,
  };

  const btnTextModifier = (buttonText: SubscriptionPlanItemLabel) => {
    switch (buttonText) {
      case 'Subscribed':
        return 'Current Plan';
      case 'Downgrade':
      case 'Upgrade':
        return `Switch to ${BILLING_INTERVAL_TO_PLAN_NAME_MAP[subscriptionPlan.billingInterval]}`;
      default:
        return buttonText;
    }
  };

  const totalIntervalPrice = useMemo(() => {
    const discount = discountPercentages[subscriptionPlan.billingInterval];
    const discountedPrice = shouldApplyDiscount
      ? subscriptionPlan.price - (subscriptionPlan.price * discount) / 100
      : subscriptionPlan.price;
    return discountedPrice;
  }, [
    subscriptionPlan.price,
    subscriptionPlan.billingInterval,
    discountPercentages,
    shouldApplyDiscount,
  ]);

  const getDescription = useCallback(
    ({
      minimumCreditCount,
      description,
      credits,
      seats,
    }: {
      minimumCreditCount?: number;
      description: string;
      credits: number;
      seats: number;
    }) => {
      switch (true) {
        case description.includes('{credits}'):
          return description.replace('{credits}', formatCompactNumber(credits));
        case description.includes('{imageGenCount}'):
          return description.replace(
            '{imageGenCount}',
            formatCompactNumber(credits / (minimumCreditCount ?? 1))
          );
        case description.includes('{docQueryCount}'):
          return description.replace(
            '{docQueryCount}',
            formatCompactNumber(credits / (minimumCreditCount ?? 1))
          );
        case description.includes('{seats}'):
          return description.replace('{seats}', formatCompactNumber(seats));

        default:
          return description;
      }
    },
    []
  );

  return {
    isLoading,
    handleButtonClick,
    btnTextModifier,
    revenueCatTooltipProps,
    subscriptionPlansFeatures,
    shouldNotShowSubscriptionItem,
    totalIntervalPrice,
    isOrganizationOwner,
    organizationOwnerTooltipProps,
    organizationOwnerButtonText,
    getDescription,
  };
};
