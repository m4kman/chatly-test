import type { NextErrorProps } from '@repo/types/next';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { useEffect } from 'react';

import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useHistoryContext } from '@/contexts/history-context';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';

type UseLogErrorEventParams = Pick<NextErrorProps, 'error'>;

export const useLogErrorEvent = ({ error }: UseLogErrorEventParams) => {
  const { currentModelInfo } = useChatConfigContext();
  const { aggregator } = useAnalyticsContext();

  const { email, userId, userPlanPeriod, userAccountStatus } =
    useUserAnalyticsInfo();
  const { deviceType } = useHistoryContext();
  useEffect(() => {
    if (error) {
      aggregator.log(
        ANALYTIC_EVENTS.error_log.withProperties({
          error_message: error.message,
          model: currentModelInfo.model,
          error_digest: error.digest,
          stack_trace: error.stack,
          email,
          user_id: userId,
          user_plan_period: userPlanPeriod,
          user_account_status: userAccountStatus,
          device: deviceType,
        })
      );
    }
  }, [
    aggregator,
    error,
    email,
    userId,
    userAccountStatus,
    userPlanPeriod,
    currentModelInfo.model,
    deviceType,
  ]);
};
