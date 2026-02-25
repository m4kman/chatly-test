'use client';

import type { FC } from 'react';
import { clientEnv } from '@repo/env/client';
import { cn } from '@repo/ui/cn';

import { ActiveSubscriptionPlan } from './active-subscription-plan';
import { SubscriptionError } from './subscription-error';
import { SubscriptionFAQs } from './subscription-faqs';
import { SubscriptionFeatures } from './subscription-features';
import { SubscriptionHeader } from './subscription-header';
import { AllSubscriptionItems } from './subscription-items';
import { SubscriptionPromotionBanner } from './subscription-promotion-banner';
import { SubscriptionReviews } from './subscription-reviews';
import { SubscriptionSkeleton } from './subscription-skeleton';
import { SubscriptionTabs } from './subscription-tabs';
import { useSubscription } from './use-subscription';

interface ManageSubscriptionSectionProps {
  isLandingPage?: boolean;
}

export const ManageSubscriptionSection: FC<ManageSubscriptionSectionProps> = ({
  isLandingPage = false,
}) => {
  const {
    isLoading,
    transformedData,
    billingIntervalTab,
    handleTabChange,
    shouldShowError,
    getOnClickHandler,
    scrollToPlanFeaturesComparison,
    discountPercentages,
    shouldApplyDiscount,
    handleCancelSubscription,
    shouldShowCancelButton,
    activePlanData,
    discountBadgeValues,
    isTeamPlan,
    handlePlanTypeToggle,
  } = useSubscription();

  if (isLoading) {
    return <SubscriptionSkeleton numberOfPlans={3} />;
  }
  if (shouldShowError) {
    return <SubscriptionError />;
  }

  return (
    <div
      className={cn(
        'flex w-full max-w-[1920px] flex-col items-center justify-center gap-24 scroll-smooth px-4 tablet:items-start tablet:px-8 desktop-sm:px-16 desktop:px-32 xl:px-64',
        {
          'px-0 tablet:px-0 desktop-sm:px-0 desktop:px-0 xl:px-0':
            isLandingPage,
        }
      )}
    >
      <div className="flex w-full flex-col items-center justify-center gap-16">
        <SubscriptionPromotionBanner />
        <div className="flex w-full flex-col items-center justify-center gap-8 overflow-visible">
          {!isLandingPage && (
            <>
              <ActiveSubscriptionPlan
                activePlanData={activePlanData}
                shouldShowCancelButton={
                  shouldShowCancelButton && !activePlanData.isCancelled
                }
                handleCancelSubscription={handleCancelSubscription}
              />
              <SubscriptionHeader />
            </>
          )}
          {isLandingPage && (
            <SubscriptionHeader
              title={`Get started with ${clientEnv.NEXT_PUBLIC_BRAND_NAME} today`}
              description="Simple and transparent pricing to fit your budget"
              isLandingPage
            />
          )}
          <SubscriptionTabs
            billingIntervalTab={billingIntervalTab}
            handleTabChange={handleTabChange}
            discountPercentages={discountBadgeValues}
          />
          <AllSubscriptionItems
            data={transformedData}
            billingIntervalTab={billingIntervalTab}
            subscribedPriceItem={activePlanData.currentlySubscribedPlan}
            isStripeFailed={activePlanData.isFailed}
            isPendingPlanChange={activePlanData.isPendingPlanChange}
            pendingPriceItemId={activePlanData.stripeSubscription?.newPriceId}
            isStripePastDue={activePlanData.isPastDue}
            getOnClickHandler={getOnClickHandler}
            hasExistingRevenueCatSubscription={
              activePlanData.hasExistingRevenueCatSubscription
            }
            scrollToPlanFeaturesComparison={scrollToPlanFeaturesComparison}
            isLandingPage={isLandingPage}
            discountPercentages={discountPercentages}
            shouldApplyDiscount={shouldApplyDiscount}
            isTeamPlan={isTeamPlan}
            onPlanTypeToggle={handlePlanTypeToggle}
          />
        </div>
        {!isLandingPage && (
          <>
            <SubscriptionReviews />
            <SubscriptionFeatures
              plans={transformedData?.[billingIntervalTab] || []}
              subscribedPriceItem={activePlanData.currentlySubscribedPlan}
              isPendingPlanChange={activePlanData.isPendingPlanChange}
              pendingPriceItemId={activePlanData.stripeSubscription?.newPriceId}
              isStripePastDue={activePlanData.isPastDue}
              getOnClickHandler={getOnClickHandler}
              hasExistingRevenueCatSubscription={
                activePlanData.hasExistingRevenueCatSubscription
              }
              isTeamPlan={isTeamPlan}
            />
            <SubscriptionFAQs />
          </>
        )}
      </div>
    </div>
  );
};
