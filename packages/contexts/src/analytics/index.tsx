import type { AnalyticEvent } from '@repo/libs/web-analytics/core/models/analytic-event';
import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import { Aggregator } from '@repo/libs/web-analytics/core/impl/analytics-provider-aggregator';
import { createContext, use, useEffect, useMemo, useRef } from 'react';

interface AnalyticsContextValue {
  aggregator: Aggregator;
  isAggregatorReady: boolean;
}

const AnalyticsContext = createContext<AnalyticsContextValue | null>(null);

export const AnalyticsContextProvider: FC<
  PropsWithChildren<AnalyticsContextValue>
> = ({ children, aggregator, isAggregatorReady }) => {
  // queue events if aggregator is not ready
  const eventQueue = useRef<AnalyticEvent[]>([]);

  // wrap aggregator to log events only when aggregator is ready
  const aggregatorWrapper = useMemo(() => {
    const wrapper = new Aggregator([]);
    wrapper.log = (event: AnalyticEvent) => {
      if (isAggregatorReady) aggregator.log(event);
      else eventQueue.current.push(event);
    };
    return wrapper;
  }, [aggregator, isAggregatorReady]);

  // log queued events when aggregator is ready
  useEffect(() => {
    if (isAggregatorReady) {
      eventQueue.current.forEach((event) => aggregator.log(event));
      eventQueue.current = [];
    }
  }, [isAggregatorReady, aggregator]);

  const values = useMemo(
    () => ({
      aggregator: aggregatorWrapper,
      isAggregatorReady,
    }),
    [aggregatorWrapper, isAggregatorReady]
  );

  return <AnalyticsContext value={values}>{children}</AnalyticsContext>;
};

export const useAnalyticsContext = () => {
  const context = use(AnalyticsContext);

  if (!context) {
    throw new Error(
      'useAnalyticsContext must be used within a AnalyticsContextProvider'
    );
  }

  return context;
};
