import { useCallback } from 'react';

import { toast } from '@/components/toast';
import { getUserSubscription } from '@/services/payment-services/user';
import { useOrganizationStore } from '@/stores/organization-store';
import { useUserStoreContext } from '@/stores/user-store';
import { getAuthHeader, getToken } from '@/utils/auth/common';

export const useRevalidateSubscription = () => {
  const setSubscription = useUserStoreContext((state) => state.setSubscription);
  const organizationId = useOrganizationStore((state) => state.organizationId);

  const revalidate = useCallback(async () => {
    try {
      const bearerToken = getToken();

      setTimeout(async () => {
        const { subscription } = await getUserSubscription({
          orgId: organizationId ?? '',
          headers: getAuthHeader(bearerToken),
        });

        setSubscription(subscription);
        return subscription;
      }, 1000);
    } catch {
      toast.error('Failed to revalidate subscription');
    }
  }, [setSubscription, organizationId]);

  return {
    revalidate,
  };
};
