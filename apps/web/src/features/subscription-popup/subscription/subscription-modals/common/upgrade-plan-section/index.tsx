import type { SubscriptionPlanName } from '@repo/constants/subscription';
import type { FC } from 'react';
import type { UpgradePlanSectionProps } from './upgrade-plan-section.types';
import { QuestionCircleIcon } from '@repo/icons/question-circle-icon';
import { Button } from '@repo/ui/button';

import { cn } from '@repo/ui/cn';
import { DialogCloseButton } from '@repo/ui/dialog';
import { WithTooltip } from '@repo/ui/tooltip';

import { Spinner } from '@/components/spinner';
import { ImagineTooltip } from '@/features/subscription/subscription-modals/common/subscription-modal/imagine-tooltip';
import { PlanItem } from '@/features/subscription/subscription-modals/common/upgrade-plan-section/plan-item';
import { UpgradePlanHeading } from '@/features/subscription/subscription-modals/common/upgrade-plan-section/upgrade-plan-heading';
import { PaymentVendorInfo } from './payment-vendors-info';
import { useUpgradePlanSection } from './use-upgrade-plan';

export const UpgradePlanSection: FC<UpgradePlanSectionProps> = ({
  isOpen,
  currentlySelectedItem,
  setCurrentlySelectedItem,
  className,
  title,
  description,
  isDailyLimitModal = false,
  planType,
  discountPercentages,
  shouldApplyDiscount = false,
  discountBadgeValues,
}) => {
  const {
    handleContinueButtonClick,
    isLoading,
    subscriptionItems,
    isSubscriptionGrowthProModalEnabled,
    isOrganizationOwner,
    organizationOwnerTooltipProps,
    organizationOwnerButtonText,
  } = useUpgradePlanSection({
    isOpen,
    currentlySelectedItem,
    setCurrentlySelectedItem,
  });

  return (
    <div
      className={cn(
        'relative flex size-full flex-col items-center justify-between gap-5 py-6 tablet:px-4 tablet:py-12 laptop:w-[480px] laptop:px-12 laptop:pt-6 laptop:pb-2',
        className
      )}
    >
      <DialogCloseButton className="absolute top-[-9px] right-[12px] size-10 p-0 tablet:top-[-5px] tablet:right-0 laptop:right-[12px]" />

      <div
        className={cn(
          'flex max-w-[384px] flex-col gap-6 text-center laptop:text-start',
          {
            'gap-4': isDailyLimitModal,
          }
        )}
      >
        <UpgradePlanHeading
          title={title}
          isDailyLimitModal={isDailyLimitModal}
          description={description}
          planType={planType}
        />

        <div className="flex w-full flex-col gap-3">
          {subscriptionItems &&
            subscriptionItems.map((subscriptionItem) => (
              <PlanItem
                key={subscriptionItem.id}
                name={
                  (subscriptionItem.billingInterval.charAt(0).toUpperCase() +
                    subscriptionItem.billingInterval.slice(
                      1
                    )) as SubscriptionPlanName
                }
                price={subscriptionItem.price}
                billingInterval={subscriptionItem.billingInterval}
                isCurrentlySelected={
                  currentlySelectedItem === subscriptionItem.billingInterval
                }
                setCurrentlySelectedItem={setCurrentlySelectedItem}
                planType={planType}
                discountPercentages={discountPercentages}
                shouldApplyDiscount={shouldApplyDiscount}
                discountBadgeValues={discountBadgeValues}
                tokens={subscriptionItem.tokens}
              />
            ))}
        </div>

        <div className="rounded-2xl bg-fill-brand-secondary px-3.5 py-2.5 text-label-sm text-brand">
          <span>
            Your credits. Your teams. Across Both Chatly and ImagineArt{' '}
            <WithTooltip
              className="inline-flex items-center align-middle"
              content={
                <ImagineTooltip
                  title="A powerful AI creative workspace."
                  description="Generate and edit images and videos, animate stills, upscale visuals, extend video frames, and automate workflows, all in one place"
                />
              }
            >
              <QuestionCircleIcon />
            </WithTooltip>{' '}
            All in one subscription.
          </span>
        </div>

        {isSubscriptionGrowthProModalEnabled && shouldApplyDiscount ? (
          <Button
            variant="none"
            size="none"
            shape="rect"
            onClick={() => handleContinueButtonClick(false)}
            disabled={isLoading}
            className="h-12 w-full rounded-xl bg-[radial-gradient(31.94%_261.02%_at_50%_50%,#E31EB2_0%,#C11A8C_50%,#AF127D_100%)] px-3 text-label-lg font-semibold text-inverse-fixed shadow-[0_12px_24px_0_rgba(255,80,232,0.15),0_6px_12px_0_rgba(255,0,212,0.16),0_-4px_0_0_#6B0C47_inset] hover:opacity-90"
          >
            {isLoading ? (
              <Spinner className="size-5 text-white" />
            ) : (
              'Get Your Discount'
            )}
          </Button>
        ) : (
          <WithTooltip {...organizationOwnerTooltipProps}>
            <Button
              variant="brand"
              className={`relative w-full cursor-pointer overflow-hidden before:absolute before:top-0 before:left-[-40%] before:h-full before:w-[8%] before:transform-[skewX(-20deg)] before:animate-[glareMove_8s_linear_infinite] before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.5)_50%,transparent_100%)] before:content-['']`}
              size="xl"
              type="button"
              onClick={() => handleContinueButtonClick(false)}
              disabled={isLoading || !isOrganizationOwner}
            >
              {isLoading ? (
                <Spinner className="size-4" />
              ) : !isOrganizationOwner ? (
                organizationOwnerButtonText
              ) : (
                'Continue'
              )}
            </Button>
          </WithTooltip>
        )}
      </div>
      <PaymentVendorInfo />
    </div>
  );
};
