import { PageName } from '@repo/constants/analytic-events/page-name';
import { PURCHASE_TRIGGERS } from '@repo/constants/analytic-events/purchase-trigger';

export const getPurchaseTrigger = (page: PageName | '') => {
  switch (page) {
    case PageName.LANDING_PAGE:
      return PURCHASE_TRIGGERS.LANDING_PAGE;
    default:
      return PURCHASE_TRIGGERS.PRICING_PLAN;
  }
};
