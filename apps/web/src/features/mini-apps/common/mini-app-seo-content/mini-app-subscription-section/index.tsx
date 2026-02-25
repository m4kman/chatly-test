'use client';

import type { FC } from 'react';

import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';
import { SubscriptionError } from '@/features/subscription-popup/subscription/subscription-error';
import { AllSubscriptionItems } from '@/features/subscription-popup/subscription/subscription-items';
import { SubscriptionTabs } from '@/features/subscription-popup/subscription/subscription-tabs';
import { useSubscription } from '@/features/subscription-popup/subscription/use-subscription';

import { MiniAppSubscriptionSectionSkeleton } from './mini-app-subscription-section-skeleton';

export const MiniAppSubscriptionSection: FC = () => {
  const { appSubscriptionSection } = useMiniAppContext();

  const {
    isLoading,
    transformedData,
    billingIntervalTab,
    handleTabChange,
    shouldShowError,
    activePlanData,
    getOnClickHandler,
    scrollToPlanFeaturesComparison,
    discountPercentages,
    shouldApplyDiscount,
    isTeamPlan,
    handlePlanTypeToggle,
  } = useSubscription();

  if (!appSubscriptionSection) return null;

  if (isLoading) {
    return <MiniAppSubscriptionSectionSkeleton />;
  }

  if (shouldShowError) {
    return <SubscriptionError />;
  }

  return (
    <div className="mx-auto flex w-full max-w-[1168px] flex-col items-center justify-center gap-8 py-10 tablet:gap-16">
      <div className="flex flex-col items-center gap-3 text-center desktop:gap-4">
        <h2 className="text-heading-sm font-semibold text-primary tablet:text-heading-lg desktop-sm:text-heading-xl">
          {appSubscriptionSection?.title}
        </h2>
        <p className="text-body-xs text-secondary tablet:text-body-md laptop:text-heading-xs">
          {appSubscriptionSection?.subtitle}
        </p>
      </div>

      <SubscriptionTabs
        billingIntervalTab={billingIntervalTab}
        handleTabChange={handleTabChange}
        discountPercentages={discountPercentages}
      />
      <AllSubscriptionItems
        data={transformedData}
        billingIntervalTab={billingIntervalTab}
        subscribedPriceItem={activePlanData?.currentlySubscribedPlan}
        isStripeFailed={activePlanData?.isFailed}
        isPendingPlanChange={activePlanData?.isPendingPlanChange}
        pendingPriceItemId={activePlanData?.stripeSubscription?.newPriceId}
        isStripePastDue={activePlanData?.isPastDue}
        getOnClickHandler={getOnClickHandler}
        hasExistingRevenueCatSubscription={
          activePlanData?.hasExistingRevenueCatSubscription
        }
        scrollToPlanFeaturesComparison={scrollToPlanFeaturesComparison}
        isLandingPage
        discountPercentages={discountPercentages}
        shouldApplyDiscount={shouldApplyDiscount}
        isTeamPlan={isTeamPlan}
        onPlanTypeToggle={handlePlanTypeToggle}
      />
    </div>
  );
};
