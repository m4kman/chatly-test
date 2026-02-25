import type { AnalyticEvent } from '../core/models/analytic-event';
import { clientEnv } from '@repo/env/client';

import TagManager from 'react-gtm-module';
import { AnalyticsProvider } from '../core/analytics-provider';

const TAG_MANAGER_ARGS = {
  gtmId: clientEnv.NEXT_PUBLIC_GTM_ID,
};

export class GtmAnalyticsProvider extends AnalyticsProvider {
  private manager: typeof TagManager;

  constructor() {
    super();
    this.manager = TagManager;
    this.manager.initialize(TAG_MANAGER_ARGS);
  }

  log(event: AnalyticEvent): void {
    const { properties } = event;

    this.manager.dataLayer({
      dataLayer: {
        event: 'gtm.click',
        'gtm.elementId': event.name,
        ...properties,
      },
    });
  }
}
