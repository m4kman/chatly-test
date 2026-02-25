import type { FC } from 'react';
import { ANALYTICS_LOCAL_STORAGE_KEYS } from '@repo/constants/analytic-events/local-storage-keys';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { useEffect } from 'react';
import { useIsClient } from 'usehooks-ts';

import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';

export const TriggerSessionStartAnalytic: FC = () => {
  const { aggregator } = useAnalyticsContext();
  const isClient = useIsClient();
  const { page, slug, source } = useHistoryContext();
  const { deviceType } = useHistoryContext();

  useEffect(() => {
    if (isClient) {
      if (
        localStorage.getItem(ANALYTICS_LOCAL_STORAGE_KEYS.SESSION_START) !==
        'true'
      ) {
        aggregator.log(
          ANALYTIC_EVENTS.session_start.withProperties({
            page_name: page,
            source,
            slug,
            ...extractUtmParamsFromCookies(),
            device: deviceType,
          })
        );
        localStorage.setItem(
          ANALYTICS_LOCAL_STORAGE_KEYS.SESSION_START,
          'true'
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClient]);

  return null;
};
