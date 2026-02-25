import type { AnalyticEvent } from './models/analytic-event';

export abstract class AnalyticsProvider {
  abstract log(event: AnalyticEvent): void;
}
