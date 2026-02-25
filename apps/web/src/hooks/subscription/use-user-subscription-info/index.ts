import { useMemo } from 'react';
import { useShallow } from 'zustand/shallow';
import { useUserStoreContext } from '@/stores/user-store';
import { getUserSubscriptionInfo } from '@/utils/subscription';

/**
 * Hook that wraps `getUserSubscriptionInfo` with loading-awareness.
 *
 * While subscription data is being fetched for an authenticated user,
 * `isSubscriptionActive` optimistically returns `true` to prevent
 * flickers of free-tier UI (e.g. upgrade CTAs) for subscribed users.
 *
 * Once subscription data has been hydrated, the actual value is used.
 */
export const useUserSubscriptionInfo = () => {
  const { subscription, isSubscriptionHydrated, user } = useUserStoreContext(
    useShallow((state) => ({
      subscription: state.subscription,
      isSubscriptionHydrated: state.isSubscriptionHydrated,
      user: state.user,
    }))
  );

  const info = getUserSubscriptionInfo(subscription);

  return useMemo(
    () => ({
      ...info,
      isSubscriptionLoading: !!user && !isSubscriptionHydrated,
    }),
    [info, isSubscriptionHydrated, user]
  );
};
