'use client';

import type { FC } from 'react';

import { SubscriptionModal } from '@/features/subscription/subscription-modals/common/subscription-modal';

import { useDailyLimitModal } from './use-daily-limit-modal';

export const DailyLimitModal: FC = () => {
  const {
    isOpen,
    onDialogOpenChange,
    selectedInterval,
    setSelectedInterval,
    transformedFeatures,
    limitReachedContent,
    setIsDailyLimitModalOpen,
    planType,
    discountPercentages,
    shouldApplyDiscount,
    discountBadgeValues,
    couponDetails,
    isPendingSubscriptionPlans,
    isSubscriptionLoading,
  } = useDailyLimitModal();

  if (isPendingSubscriptionPlans || isSubscriptionLoading) return null;

  return (
    <SubscriptionModal
      isOpen={isOpen}
      handleOpenChange={onDialogOpenChange}
      selectedInterval={selectedInterval}
      setSelectedInterval={setSelectedInterval}
      transformedFeatures={transformedFeatures}
      setIsModalOpen={setIsDailyLimitModalOpen}
      title={limitReachedContent.heading}
      description={limitReachedContent.description}
      isDailyLimitModal
      planType={planType}
      discountPercentages={discountPercentages}
      shouldApplyDiscount={shouldApplyDiscount}
      discountBadgeValues={discountBadgeValues}
      couponDetails={couponDetails}
    />
  );
};
