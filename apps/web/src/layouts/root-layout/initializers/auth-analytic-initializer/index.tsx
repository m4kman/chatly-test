import type { FC } from 'react';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { SignupChannel } from '@repo/constants/analytic-events/signup';
import { SUBSCRIPTION_POPUP_TRIGGERS } from '@repo/constants/analytic-events/subscription-popup-trigger';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useIsClient } from 'usehooks-ts';

import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';

export const TriggerUserAuthAnalytic: FC = () => {
  const { aggregator } = useAnalyticsContext();
  const searchParams = useSearchParams();
  const isClient = useIsClient();
  const { deviceType } = useHistoryContext();
  const {
    page,
    slug,
    source,
    userId,
    name,
    email,
    userAccountStatus,
    userPlanPeriod,
    firstPageView,
    signUpCTA,
    userPlan,
  } = useUserAnalyticsInfo();

  useEffect(() => {
    if (userId && isClient) {
      const properties = {
        page_name: page,
        source,
        slug,
        user_id: userId,
        distinct_id: userId,
        signup_channel:
          (sessionStorage.getItem(
            ANALYTICS_SESSION_STORAGE_KEYS.SIGNUP_CHANNEL
          ) as SignupChannel) ?? SignupChannel.EMAIL,
        name,
        email,
        trigger:
          sessionStorage.getItem(ANALYTICS_SESSION_STORAGE_KEYS.AUTH_TRIGGER) ??
          '',
        user_account_status: userAccountStatus,
        user_plan_period: userPlanPeriod,
        first_page_view: firstPageView,
        signup_cta: signUpCTA,
        user_plan: userPlan,
        device: deviceType,
        ...extractUtmParamsFromCookies(),
      };

      // clear session storage
      sessionStorage.removeItem(ANALYTICS_SESSION_STORAGE_KEYS.SIGNUP_CHANNEL);
      sessionStorage.removeItem(ANALYTICS_SESSION_STORAGE_KEYS.AUTH_TRIGGER);

      if (searchParams.get(SEARCH_PARAM_KEYS.IS_SIGN_UP) === 'true') {
        sessionStorage.setItem(
          ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
          SUBSCRIPTION_POPUP_TRIGGERS.POST_SIGNUP
        );

        aggregator.log(
          ANALYTIC_EVENTS.signup_completed.withProperties(properties)
        );
        sessionStorage.removeItem(
          ANALYTICS_SESSION_STORAGE_KEYS.FIRST_PAGE_VIEW
        );
      }
      if (searchParams.get(SEARCH_PARAM_KEYS.IS_SIGN_UP) === 'false') {
        sessionStorage.setItem(
          ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
          SUBSCRIPTION_POPUP_TRIGGERS.POST_LOGIN
        );

        aggregator.log(
          ANALYTIC_EVENTS.login_completed.withProperties(properties)
        );
        sessionStorage.removeItem(
          ANALYTICS_SESSION_STORAGE_KEYS.FIRST_PAGE_VIEW
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClient]);

  return null;
};
