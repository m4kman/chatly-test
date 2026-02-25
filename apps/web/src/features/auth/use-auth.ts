import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import {
  isAuthenticatedUnallowedRoute,
  isLandingPageRoute,
  isMainAppRoute,
} from '@repo/utils/url';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect } from 'react';

import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';

export const useAuth = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { aggregator } = useAnalyticsContext();

  const { page, slug, deviceType, signUpCTA, firstPageView, source } =
    useHistoryContext();

  const handleOpenChange = async (value: boolean) => {
    if (!value) {
      const redirect =
        searchParams.get(SEARCH_PARAM_KEYS.REDIRECT) ?? ABSOLUTE_ROUTES.ROOT;
      const redirectUrlObj = new URL(redirect, window.location.origin);

      const redirectUrl = redirectUrlObj.toString();

      const pathname = redirectUrlObj.pathname;

      if (isMainAppRoute(pathname)) {
        const idMatch = pathname.match(/\/([a-f0-9-]{36})(\/|$)/);
        const redirectUrlWithoutId = idMatch
          ? redirectUrl.replace(/\/[^/]+$/, '')
          : redirectUrl;
        router.push(redirectUrlWithoutId);

        return;
      }

      if (
        (isAuthenticatedUnallowedRoute(pathname) ||
          pathname === ABSOLUTE_ROUTES.ROOT) &&
        isLandingPageRoute(pathname)
      ) {
        router.push(redirectUrl);

        return;
      }

      router.push(ABSOLUTE_ROUTES.ROOT);
    }
  };

  const handleSignupModalAnalytics = useCallback(() => {
    aggregator.log(
      ANALYTIC_EVENTS.signup_modal_opened.withProperties({
        trigger:
          sessionStorage.getItem(ANALYTICS_SESSION_STORAGE_KEYS.AUTH_TRIGGER) ??
          '',
        page_name: page,
        slug,
        signup_cta: signUpCTA,
        source,
        device: deviceType,
        first_page_view: firstPageView,
        ...extractUtmParamsFromCookies(),
      })
    );

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    handleSignupModalAnalytics();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    handleOpenChange,
  };
};
