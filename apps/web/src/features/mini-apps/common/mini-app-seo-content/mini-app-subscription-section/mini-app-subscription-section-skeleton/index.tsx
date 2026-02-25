import { SubscriptionSkeleton } from '@/features/subscription-popup/subscription/subscription-skeleton';

export const MiniAppSubscriptionSectionSkeleton = () => {
  return (
    <div className="mx-auto flex w-full max-w-[1168px] flex-col items-center justify-center gap-8 pb-10 desktop:gap-16">
      <SubscriptionSkeleton numberOfPlans={3} />
    </div>
  );
};
