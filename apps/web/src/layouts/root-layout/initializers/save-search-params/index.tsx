'use client';

import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { saveURLSearchParams } from '@repo/utils/url';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

import { setCookiesForUtmPlan } from '@/utils/auth/token';

/**
 * Saves the URL search parameters to cookies.
 */
export const SaveSearchParam = () => {
  const searchParams = useSearchParams();
  const subscriptionPlans = useRemoteConfigStoreContext(
    (state) => state.subscriptionPlans
  );

  useEffect(() => {
    saveURLSearchParams(searchParams);
    setCookiesForUtmPlan(searchParams, subscriptionPlans);
  }, [searchParams, subscriptionPlans]);

  return null;
};
