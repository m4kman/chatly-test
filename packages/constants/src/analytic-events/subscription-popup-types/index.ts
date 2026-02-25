type DiscountPopupValue = `popup_discount_${number}`;
type DiscountPopupKey = `DISCOUNT_${number}`;

export const SUBSCRIPTION_POPUPS: Record<string, string> &
  Record<DiscountPopupKey, DiscountPopupValue> = {
  DAILY_LIMIT: 'popup_daily_limit',
  PRO_PLAN: 'popup_pro_plan',
  POST_SIGNUP: 'popup_post_signup',
  POPUP_UPSELL: 'popup_upsell',
  DISCOUNT_30: 'popup_discount_30',
  DISCOUNT_50: 'popup_discount_50',
  DISCOUNT_20: 'popup_discount_20',
  BASIC_TO_STANDARD: 'popup_basic_to_standard',
  IMAGE_GEN_LIMIT: 'popup_image_gen_limit',
  PROMOTION_BANNER: 'popup_promotion_banner',
} as const;
