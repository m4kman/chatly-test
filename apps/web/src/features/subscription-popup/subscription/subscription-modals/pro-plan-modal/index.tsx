import type { FC } from 'react';
import { PRO_PLAN_MODAL } from '@repo/constants/subscription';

import { SubscriptionModal } from '@/features/subscription/subscription-modals/common/subscription-modal';

import { useProPlan } from './use-pro-plan';

export const ProPlanModal: FC = () => {
  const {
    isOpen,
    handleOpenChange,
    selectedInterval,
    setSelectedInterval,
    transformedFeatures,
    setIsModalOpen,
    planType,
    discountPercentages,
    shouldApplyDiscount,
    discountBadgeValues,
    couponDetails,
    isPendingSubscriptionPlans,
    isSubscriptionLoading,
  } = useProPlan();

  if (isPendingSubscriptionPlans || isSubscriptionLoading) return null;

  return (
    <SubscriptionModal
      isOpen={isOpen}
      handleOpenChange={handleOpenChange}
      selectedInterval={selectedInterval}
      setSelectedInterval={setSelectedInterval}
      transformedFeatures={transformedFeatures}
      setIsModalOpen={setIsModalOpen}
      title={PRO_PLAN_MODAL.TITLE}
      description={PRO_PLAN_MODAL.DESCRIPTION}
      planType={planType}
      discountPercentages={discountPercentages}
      shouldApplyDiscount={shouldApplyDiscount}
      discountBadgeValues={discountBadgeValues}
      couponDetails={couponDetails}
    />
  );
};
