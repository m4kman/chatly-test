export const SEARCH_PARAM_KEYS = {
  HASH: 'hash',
  /**
   * Secret token to retrieve remote config
   */
  SECRET_TOKEN: 'secret',
  TAB: 'tab',

  // Auth
  TOKEN: 'token',
  PRODUCT: 'product',
  REDIRECT: 'redirect',
  IS_SIGN_UP: 'isSignUp',
  OPEN: 'open',
  EMAIL: 'email',

  // Subscription
  PRICE_ID: 'priceId',
  SESSION_ID: 'session_id',

  QUANTITY: 'quantity',
  MODEL: 'model',
  PROMPT: 'prompt',
  UTM_EXPERIMENT: 'utm_experiment',
  UTM_MODEL: 'utm_model',
  UTM_PLAN: 'utm_plan',
  SUBSCRIPTION_SUCCESS: 'subscriptionSuccess',
  SHOULD_CARRY_FORWARD: 'shouldCarryForward',
  UTM_COUPON: 'utm_coupon',
  COUPON: 'coupon',

  IS_WEB_SEARCH: 'webSearch',
  FEATURE: 'feature',
  INVITE_ORG_ID: 'inviteOrgId',
  CREDITS_TOPUP: 'creditsTopup',
  ORG_ID: 'orgId',
} as const;
