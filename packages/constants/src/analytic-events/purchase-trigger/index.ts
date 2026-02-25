import { AddToCartTrigger } from '../add-to-cart-trigger';

export const PURCHASE_TRIGGERS = {
  PRICING_PLAN: 'pricing_plan',
  ...AddToCartTrigger,
} as const;
