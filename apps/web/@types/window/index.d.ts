export {};

interface ChatbaseOptions {
  close: () => void;
}

interface BingUET {
  push: (a: string, e: string, properties?: Record<string, unknown>) => void;
}

type BillingProvider =
  | 'stripe'
  | 'chargebee'
  | 'braintree'
  | 'paddle'
  | 'paddling-billing';

type ChurnkeyMode = 'live' | 'test';

type ChurnkeyCustomer = Record<string, any>;

type ChurnkeyCoupon = Record<string, any>;

type ChurnkeySurveyResponse = Record<string, any>;

type ChurnkeyFreeformFeedback = string;

type ChurnkeySessionResults = Record<string, any>;

interface ChurnkeyPlan {
  planId: string;
  [key: string]: any;
}

interface ChurnkeyDynamicOffers {
  discount?: {
    couponId?: string;
  };
  planChange?: {
    planIds?: string[];
  };
}

interface ChurnkeyHandlerCallbacks {
  handlePause?: (
    customer: ChurnkeyCustomer,
    options: { pauseDuration: number }
  ) => Promise<void>;
  handleCancel?: (
    customer: ChurnkeyCustomer,
    surveyResponse: ChurnkeySurveyResponse,
    freeformFeedback: ChurnkeyFreeformFeedback
  ) => Promise<void>;
  handleDiscount?: (
    customer: ChurnkeyCustomer,
    coupon: ChurnkeyCoupon
  ) => Promise<void>;
  handleTrialExtension?: (
    customer: ChurnkeyCustomer,
    options: { trialExtensionDays: number }
  ) => Promise<void>;
  handlePlanChange?: (
    customer: ChurnkeyCustomer,
    options: { plan: ChurnkeyPlan }
  ) => Promise<void>;
  handleSupportRequest?: (customer: ChurnkeyCustomer) => void;
  handleRedirect?: (
    customer: ChurnkeyCustomer,
    options: { redirectLabel: string; redirectUrl: string }
  ) => void;
}

interface ChurnkeyListenerCallbacks {
  onPause?: (
    customer: ChurnkeyCustomer,
    options: { pauseDuration: number }
  ) => void;
  onCancel?: (
    customer: ChurnkeyCustomer,
    surveyResponse: ChurnkeySurveyResponse
  ) => void;
  onDiscount?: (customer: ChurnkeyCustomer, coupon: ChurnkeyCoupon) => void;
  onTrialExtension?: (
    customer: ChurnkeyCustomer,
    options: { trialExtensionDays: number }
  ) => void;
  onPlanChange?: (
    customer: ChurnkeyCustomer,
    options: { planId: string }
  ) => void;
  onGoToAccount?: (sessionResults: ChurnkeySessionResults) => void;
  onClose?: (sessionResults: ChurnkeySessionResults) => void;
  onStepChange?: (newStep: string, oldStep: string) => void;
}

type ChurnkeyInitOptions = {
  customerId?: string;
  subscriptionId?: string;
  authHash: string;
  appId: string;
  provider: BillingProvider;
  mode: ChurnkeyMode;
  record?: boolean;
  preview?: boolean;
  report?: boolean;
  bypassDiscountAppliedScreen?: boolean;
  bypassPauseAppliedScreen?: boolean;
  customerAttributes?: Record<string, any>;
  dynamicOffers?: ChurnkeyDynamicOffers;
} & ChurnkeyHandlerCallbacks &
  ChurnkeyListenerCallbacks;

declare global {
  interface Window {
    uetq: BingUET;
    AffiliateID?: string;
    BannerID?: string;
    CampaignID?: string;
    Channel?: string;
    Data1?: string;
    Data2?: string;
    chatbase?: ChatbaseOptions;
    churnkey?: {
      init: (action: 'show' | 'restart', options: ChurnkeyInitOptions) => void;
      clearState: () => void;
    };
  }
}
