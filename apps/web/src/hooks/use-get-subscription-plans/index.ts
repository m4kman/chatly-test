import { useOrganizationStore } from '@/stores/organization-store';

import { useUserStoreContext } from '@/stores/user-store';
import {
  useGetSubscriptionsWithAuth,
  useGetSubscriptionsWithoutAuth,
} from '../payment/subscription';

export const useGetSubscriptionPlans = () => {
  const user = useUserStoreContext((state) => state.user);
  const organizationId =
    useOrganizationStore((state) => state.organizationId) ?? '';

  const subscriptionsWithAuth = useGetSubscriptionsWithAuth({
    organizationId,
    enabled: !!user && !!organizationId,
  });
  const subscriptionWihoutAuth = useGetSubscriptionsWithoutAuth({
    organizationId,
    enabled: !user && !!organizationId,
  });

  return user ? subscriptionsWithAuth : subscriptionWihoutAuth;
};
