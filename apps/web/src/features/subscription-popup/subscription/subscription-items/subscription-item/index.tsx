import type { FC } from 'react';
import type { SubscriptionItemProps } from './subscription-item.types';
import { CheckIcon } from '@repo/icons/check';
import { ImagineLogo } from '@repo/icons/imagine-logo';
import { LogoIcon } from '@repo/icons/logo';

import { QuestionCircleIcon } from '@repo/icons/question-circle-icon';

import { XIcon } from '@repo/icons/x';

import {
  SubscriptionBusinessType,
  SubscriptionProductType,
} from '@repo/types/subscription';
import { cn } from '@repo/ui/cn';
import { WithTooltip } from '@repo/ui/tooltip';
import { getMonthlyPrice } from '@/utils/subscription';
import { SubscriptionButton } from '../../subscription-button';
import { SubscriptionItemPricing } from './subscription-item-pricing';
import { useSubscriptionItem } from './use-subscription-item';

export const SubscriptionItem: FC<SubscriptionItemProps> = ({
  index,
  to,
  btnText,
  isDisabled = false,
  subscriptionPlan,
  onClickHandler,
  hasExistingRevenueCatSubscription,
  monthlyPrice,
  discountPercentages,
  shouldApplyDiscount,
}) => {
  const {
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
  } = useSubscriptionItem({
    to,
    onClickHandler,
    subscriptionPlan,
    discountPercentages,
    shouldApplyDiscount,
  });

  if (shouldNotShowSubscriptionItem) {
    return null;
  }

  return (
    <div
      className={cn(
        'relative flex size-full max-w-full flex-1 flex-col justify-between gap-12 overflow-hidden rounded-2xl bg-surface p-6 desktop-sm:max-w-[384px]',
        {
          'bg-[linear-gradient(207deg,rgb(var(--bg-surface-secondary))_0%,rgba(176,213,254,0.27)_68.92%,rgba(0,123,255,0.06)_100%)]':
            subscriptionPlan.name === SubscriptionProductType.STANDARD ||
            (subscriptionPlan.businessType ===
              SubscriptionBusinessType.ENTERPRISE &&
              index === 0),
          'bg-[linear-gradient(207deg,rgb(var(--bg-surface-secondary))_0%,rgba(252,177,236,0.27)_68.92%,rgba(200,0,255,0.64)_100%)]':
            subscriptionPlan.name === SubscriptionProductType.PRO,

          'bg-[linear-gradient(207deg,rgb(var(--bg-surface-secondary))_0%,rgba(255,183,3,0.27)_68.92%,rgba(255,183,3,0.64)_100%)]':
            subscriptionPlan.businessType ===
              SubscriptionBusinessType.ENTERPRISE && index === 1,
        }
      )}
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h6 className="text-body-md font-medium text-primary capitalize">
            {subscriptionPlan.name}
          </h6>
          <div className="flex flex-col gap-1">
            <SubscriptionItemPricing
              price={getMonthlyPrice({
                price: subscriptionPlan.price,
                billingInterval: subscriptionPlan.billingInterval,
                discountPercentages,
                shouldApplyDiscount,
              })}
              monthlyPrice={monthlyPrice}
              showCutOffPrice={
                discountPercentages[subscriptionPlan.billingInterval] !== 0
              }
            />
            <p className="text-label-sm text-secondary">
              A total of ${totalIntervalPrice} billed{' '}
              {subscriptionPlan.billingInterval}
            </p>
          </div>
        </div>
        {hasExistingRevenueCatSubscription ? (
          <WithTooltip {...revenueCatTooltipProps}>
            <SubscriptionButton
              handleButtonClick={handleButtonClick}
              isDisabled={isDisabled}
              isLoading={isLoading}
              btnTextModifier={btnTextModifier}
              btnText={btnText}
              hasExistingRevenueCatSubscription={
                hasExistingRevenueCatSubscription
              }
              isOrganizationOwner={isOrganizationOwner}
            />
          </WithTooltip>
        ) : (
          <SubscriptionButton
            handleButtonClick={handleButtonClick}
            isDisabled={isDisabled}
            isLoading={isLoading}
            btnTextModifier={btnTextModifier}
            btnText={btnText}
            hasExistingRevenueCatSubscription={
              hasExistingRevenueCatSubscription
            }
            isOrganizationOwner={isOrganizationOwner}
            organizationOwnerTooltipProps={organizationOwnerTooltipProps}
            organizationOwnerButtonText={organizationOwnerButtonText}
          />
        )}
        <div className="flex items-center justify-between rounded-[12px] border border-secondary-hover px-3 py-[3px]">
          <span className="text-body-sm text-secondary">Included in plan</span>
          <div className="flex items-center gap-3">
            <LogoIcon className="size-4.5" />
            <ImagineLogo className="size-6" />
          </div>
        </div>
        <div className="z-10 flex flex-col items-start gap-3">
          {subscriptionPlansFeatures[subscriptionPlan.name]?.map(
            ({
              description,
              isAvailable,
              minimumCreditCount,
              hasInfoTooltip,
              tooltipInfo,
            }) => (
              <div className="flex items-center gap-3" key={description}>
                {isAvailable ? (
                  <CheckIcon className="size-5 shrink-0 text-primary" />
                ) : (
                  <XIcon className="size-5 shrink-0 text-critical" />
                )}
                <div className="flex items-center justify-center gap-1.5">
                  <p className="text-label-md text-wrap text-primary">
                    {getDescription({
                      credits: subscriptionPlan.tokens,
                      description,
                      minimumCreditCount,
                      seats: subscriptionPlan.seats,
                    })}
                  </p>
                  {hasInfoTooltip && (
                    <WithTooltip content={tooltipInfo}>
                      <QuestionCircleIcon className="size-3 stroke-[1.5px] text-secondary" />
                    </WithTooltip>
                  )}
                </div>
              </div>
            )
          )}
        </div>
      </div>
      <div
        className={cn(
          'absolute -bottom-10 -left-10 z-0 h-[213px] w-[160px] rotate-45 rounded-full blur-3xl',
          {
            'bg-[rgba(0,123,255,0.50)]':
              subscriptionPlan.name === SubscriptionProductType.STANDARD ||
              (subscriptionPlan.businessType ===
                SubscriptionBusinessType.ENTERPRISE &&
                index === 0),
            'bg-[rgba(192,159,233,0.50)]':
              subscriptionPlan.name === SubscriptionProductType.PRO,
            'bg-[rgba(255,183,3,0.50)]':
              subscriptionPlan.businessType ===
                SubscriptionBusinessType.ENTERPRISE && index === 1,
            hidden: subscriptionPlan.name === SubscriptionProductType.STARTER,
          }
        )}
      />
    </div>
  );
};
