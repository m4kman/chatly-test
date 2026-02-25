'use client';

import { googleLogout } from '@react-oauth/google';
import { SUBSCRIPTION_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { getURLWithParams } from '@repo/utils/url';
import { usePathname, useRouter } from 'next/navigation';

import { useCallback } from 'react';
import { toast } from '@/components/toast';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { logout } from '@/services/auth-services/auth';
import { useUserStoreContext } from '@/stores/user-store';
import { getSubscriptionCTAModalLocalStorageKey } from '@/utils/subscription';

export const useLogout = () => {
  const router = useRouter();
  const { aggregator } = useAnalyticsContext();
  const pathname = usePathname();

  const user = useUserStoreContext((state) => state.user);

  const logoutUser = useUserStoreContext((state) => state.logoutUser);

  const handleLogoutCleanup = useCallback(() => {
    const userId = user!.id;
    const subscriptionCTALocalStorageKey =
      getSubscriptionCTAModalLocalStorageKey(userId);
    localStorage.removeItem(subscriptionCTALocalStorageKey);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.ORGANIZATION_ID);

    sessionStorage.removeItem(
      SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_CHECKOUT
    );
  }, [user]);

  return useCallback(() => {
    logout().catch(() => {});
    try {
      googleLogout();
      logoutUser();
    } catch {
      toast.error('Failed to logout');
    }

    handleLogoutCleanup();

    const searchParams = new URLSearchParams(window.location.search);

    const utmModel = searchParams.get(SEARCH_PARAM_KEYS.UTM_MODEL);

    if (utmModel) {
      let redirectPath = '';
      switch (true) {
        case pathname.includes(ABSOLUTE_ROUTES.IMAGE):
          redirectPath = ABSOLUTE_ROUTES.IMAGE;
          break;
        case pathname.includes(ABSOLUTE_ROUTES.DOCS):
          redirectPath = ABSOLUTE_ROUTES.DOCS;
          break;
        default:
          redirectPath = ABSOLUTE_ROUTES.ROOT;
          break;
      }

      const redirectUrl = new URL(redirectPath, window.location.origin);
      const currentSearchParams = new URLSearchParams();
      currentSearchParams.set(SEARCH_PARAM_KEYS.UTM_MODEL, utmModel);

      currentSearchParams.forEach((value, key) => {
        redirectUrl.searchParams.set(key, value);
      });

      router.push(
        getURLWithParams(ABSOLUTE_ROUTES.AUTH, {
          [SEARCH_PARAM_KEYS.REDIRECT]: redirectUrl.href,
        })
      );

      return;
    }

    router.push(ABSOLUTE_ROUTES.AUTH);
    aggregator.log(ANALYTIC_EVENTS.logout);
  }, [aggregator, logoutUser, router, pathname, handleLogoutCleanup]);
};
