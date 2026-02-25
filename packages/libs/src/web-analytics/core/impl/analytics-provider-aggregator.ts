import type { AnalyticEvent } from '../models/analytic-event';
import { AnalyticsProvider } from '../analytics-provider';

export class Aggregator extends AnalyticsProvider {
  constructor(private analytics: AnalyticsProvider[]) {
    super();
  }

  log(event: AnalyticEvent): void {
    this.analytics.forEach((analytic) => analytic.log(event));
  }
}
