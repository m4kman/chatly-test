import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { getURLWithParams } from '@repo/utils/url';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

import { useUserStoreContext } from '@/stores/user-store';
/**
 * A custom hook that triggers authentication if there is no user and optionally sets an analytic trigger.
 *
 * This hook retrieves the current user from the user store context and the router instance.
 * It returns a callback function that, when invoked, checks if there is no user and redirects
 * to the authentication route if necessary. If an analytic trigger is provided, it sets it in
 * the session storage before redirecting.
 *
 * @returns {(analyticTrigger?: string) => void} A callback function that triggers authentication if there is no user.
 */
export const useTriggerAuthIfNoUser = () => {
  const user = useUserStoreContext((state) => state.user);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  let finalUrl = '';
  if (typeof window !== 'undefined') {
    const redirectUrl = new URL(pathname, window.location.origin);

    redirectUrl.search = searchParams.toString();

    finalUrl = getURLWithParams(ABSOLUTE_ROUTES.AUTH, {
      [SEARCH_PARAM_KEYS.REDIRECT]: redirectUrl.href,
    });
  }

  const triggerAuthIfNoUser = useCallback(
    (analyticTrigger?: string) => {
      if (!user) {
        if (analyticTrigger)
          sessionStorage.setItem(
            ANALYTICS_SESSION_STORAGE_KEYS.AUTH_TRIGGER,
            analyticTrigger
          );

        router.push(finalUrl || ABSOLUTE_ROUTES.AUTH);
      }
    },
    [router, user, finalUrl]
  );

  return triggerAuthIfNoUser;
};
