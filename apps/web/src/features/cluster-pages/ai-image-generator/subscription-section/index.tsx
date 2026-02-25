'use client';

import type { FC } from 'react';

import type { SubscriptionSection as SubscriptionSectionProps } from '@/types/strapi/cluster-pages/cluster-page-components';
import { SubscriptionError } from '@/features/subscription-popup/subscription/subscription-error';
import { AllSubscriptionItems } from '@/features/subscription-popup/subscription/subscription-items';
import { SubscriptionTabs } from '@/features/subscription-popup/subscription/subscription-tabs';
import { useSubscription } from '@/features/subscription-popup/subscription/use-subscription';

import { SubscriptionSectionHeader } from './subscription-section-header';
import { SubscriptionSectionSkeleton } from './subscription-section-skeleton';

export const SubscriptionSection: FC<SubscriptionSectionProps> = ({
  title,
  subtitle,
}) => {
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

  if (isLoading) {
    return <SubscriptionSectionSkeleton />;
  }

  if (shouldShowError) {
    return <SubscriptionError />;
  }

  return (
    <div className="mx-auto flex flex-col items-center justify-center gap-8 px-4 py-8 tablet:px-8 tablet:py-20 desktop-sm:p-20 desktop:gap-12">
      <SubscriptionSectionHeader title={title} subtitle={subtitle} />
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
