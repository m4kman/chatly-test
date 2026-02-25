import { SubscriptionSkeleton } from '@/features/subscription-popup/subscription/subscription-skeleton';

export const SubscriptionSectionSkeleton = () => {
  return (
    <div className="mx-auto flex flex-col items-center justify-center gap-8 px-4 py-8 tablet:px-8 tablet:py-20 desktop-sm:p-20 desktop:gap-12">
      <SubscriptionSkeleton numberOfPlans={3} />
    </div>
  );
};
