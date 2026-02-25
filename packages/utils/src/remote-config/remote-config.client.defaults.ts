import type { PromptPresets } from '@repo/types/remote-config';
import type { RemoteConfigClientState } from './remote-config.types';
import { ChatPresetEnum } from '@repo/constants/chat-presets';
import { DialogName } from '@repo/constants/dialogs';
import { DEFAULT_FEATURE_LIMITS, FeatureList } from '@repo/constants/features';
import { BillingInterval } from '@repo/constants/subscription';

import { SubscriptionProductType } from '@repo/types/subscription';

export const REMOTE_CONFIG_CLIENT_DEFAULT_STATE: RemoteConfigClientState = {
  faqs: [],
  models: [],
  defaultIGTouchpointModel: '',
  discountPercentages: {
    quarterly: 0,
    yearly: 0,
    monthly: 0,
  },
  discountCouponModalsConfig: {},
  subscriptionOfferings: [],
  landingPageModels: [],
  presetsTooltipContent: {
    fileButton: '',
    promptBox: '',
  },
  promptPresets: Object.values(ChatPresetEnum).reduce<PromptPresets>(
    (acc, preset) => {
      acc[preset] = {
        icon: '',
        promptText: '',
        prompts: [],
      };
      return acc;
    },
    {} as PromptPresets
  ),
  modalsToggleConfig: {
    releaseAnnouncementModals: {
      [DialogName.ONBOARDING_MODAL]: false,
      [DialogName.IMAGE_GEN_ONBOARDING_MODAL]: false,
    },
    subscriptionModals: {
      [DialogName.PRO_MODAL]: true,
      [DialogName.BASIC_TO_STANDARD_MODAL]: true,
    },
    dailyLimitModals: {
      [DialogName.DAILY_LIMIT]: true,
      [DialogName.DISCOUNT_MODAL]: true,
    },
    growthModals: {
      [DialogName.GROWTH_CAMPAIGN_MODAL]: true,
    },
  },
  landingPageFooter: {
    data: [],
    marqueeKeywords: [],
    ctaContent: {
      ctaLabel: '',
      ctaButtonText: '',
      ctaButtonUrl: '',
      animatedCTA: {
        brandName: '',
        ctaText: '',
        ctaUrl: '',
      },
    },
  },

  authShowcaseReviews: {
    data: [],
  },
  authShowcaseRatingContent: {
    heading: {
      lineOne: '#1',
      lineTwo: 'AI Assistant',
    },
    users: '30M+',
    totalRatings: '100K+',
  },
  isHistoryActive: false,
  contextWindow: 9,
  messagesForTriggerLoading: {
    agentic_rag_retriever: [],
    generate_image_based_on_user_prompt: [],
    searxNG_search: [],
    web_retriever: [],
    reasoning: [],
  },
  sidebar: {
    sections: [],
  },
  globalBanner: {
    enabled: false,
    bgColor: '',
    textColor: '',
    text: '',
    name: '',
    allowedRoutes: [],
  },

  branding: {
    logos: {
      [FeatureList.AI_CHAT]: '',
      [FeatureList.IMAGE_GENERATION]: '',
      [FeatureList.AI_DOCS]: '',
    },
  },
  clusterPagesConfig: {
    animatedFooterBgVideoUrl: '',
  },
  imageGenPresets: [],
  imageGenModels: [],
  imageGenAspectRatios: [],
  subscriptionComparison: {
    totalCost: 0,
    plans: [],
  },
  subscriptionFeatures: {},
  landingPageAssets: {
    hero: '',
    footer: '',
  },
  userSubscriptionLimits: {
    [BillingInterval.MONTHLY]: {
      [SubscriptionProductType.FREE]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.BASIC]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.STARTER]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.VYRO]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.STANDARD]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.PRO]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.TEAMS_CREATOR]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.TEAMS_SCALE]: DEFAULT_FEATURE_LIMITS,
    },
    [BillingInterval.QUARTERLY]: {
      [SubscriptionProductType.FREE]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.BASIC]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.STARTER]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.VYRO]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.STANDARD]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.PRO]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.TEAMS_CREATOR]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.TEAMS_SCALE]: DEFAULT_FEATURE_LIMITS,
    },
    [BillingInterval.YEARLY]: {
      [SubscriptionProductType.FREE]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.BASIC]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.STARTER]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.VYRO]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.STANDARD]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.PRO]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.TEAMS_CREATOR]: DEFAULT_FEATURE_LIMITS,
      [SubscriptionProductType.TEAMS_SCALE]: DEFAULT_FEATURE_LIMITS,
    },
  },
  onboardingModal: {
    feature: [],
    merger: {
      path: '',
      key: '',
      items: [],
    },
  },
  dailyLimitBrandFeatures: [],
  discountModalOfferings: [
    {
      discountPercentage: 0,
      features: [],
    },
  ],
  mobileAppDownload: {
    link: '',
    qr: '',
    urlScheme: '',
    androidLink: '',
    iosLink: '',
  },
  showMobileAppBanner: false,
  growthCampaignModalSteps: [],
  growthCampaignModalReviews: [],
  feedbackMessages: [],
  subscriptionPlansFeatures: {
    [SubscriptionProductType.FREE]: [],
    [SubscriptionProductType.BASIC]: [],
    [SubscriptionProductType.STARTER]: [],
    [SubscriptionProductType.STANDARD]: [],
    [SubscriptionProductType.PRO]: [],
    [SubscriptionProductType.VYRO]: [],
    [SubscriptionProductType.TEAMS_CREATOR]: [],
    [SubscriptionProductType.TEAMS_SCALE]: [],
  },
  plansComparison: [],
  subscriptionFAQs: [],
  subscriptionPopupReviews: [],
  subscriptionPlans: [],
  subscriptionStandardModalFeatures: {
    paymentCards: [],
    upgradeSection: {
      headings: {
        [FeatureList.AI_CHAT]: {
          start: '',
          middle: '',
          end: '',
        },
        [FeatureList.IMAGE_GENERATION]: {
          start: '',
          middle: '',
          end: '',
        },
        [FeatureList.AI_DOCS]: {
          start: '',
          middle: '',
          end: '',
        },
      },
    },
    features: [],
  },
  subscriptionBasicModalFeatures: {
    paymentCards: [],
    upgradeSection: {
      headings: {
        [FeatureList.AI_CHAT]: {
          start: '',
          middle: '',
          end: '',
        },
        [FeatureList.IMAGE_GENERATION]: {
          start: '',
          middle: '',
          end: '',
        },
        [FeatureList.AI_DOCS]: {
          start: '',
          middle: '',
          end: '',
        },
      },
    },
    features: [],
  },
  forcedThemeRoutes: [],
  featureFlags: {},
  subscriptionBasicToStandardModal: {
    models: [],
    features: [],
  },
  clusterPagesHeaderConfig: {
    navbar: [],
  },
  freeMediaTokens: 0,
  socialLinks: [],
  supportResources: [],
  imageGenOnboardingModal: {
    feature: [],
  },
  imageGenCustomDashboardConfig: [],
  globalConfig: {
    teams: {
      maxOrgsPerUser: 5,
    },
    imageGen: {
      credits: {
        backgroundRemover: 0,
        upscaler: 0,
        minimum: 0,
      },
      defaults: {
        autoModelStyleId: '',
        defaultEditModelStyleId: '',
      },
    },
    aiDocs: {
      credits: {
        minimum: 0,
      },
    },
  },
  ltmCount: 0,
  authShowcase: {
    mainIcon: '',
    modelIcons: [],
    content: {
      titleLine1: '',
      titleLine2: '',
      typewriterWords: [],
      description: '',
    },
  },
  toolCalls: {
    allTools: [],
    webSearch: '',
    docsWebSearch: '',
    imageGeneration: '',
    rag: '',
    webScrapper: '',
    structure: '',
    plan: '',
    docsScrapper: '',
    docsRag: '',
  },
  utmCoupons: {},
  promotionBanner: {
    popupBanner: {
      isEnabled: false,
      coupon: '',
      couponCode: '',
      discountPercentage: 0,
      title: '',
      description: '',
      buttonText: '',
      image: '',
    },
  },
  greetings: {
    chat: [],
    imageGen: [],
    docs: [],
  },
  handOffConfig: {
    messages: {
      sheets: '',
      slides: '',
      image: '',
    },
    cards: {
      sheets: { image: '', title: '', description: '' },
      slides: { image: '', title: '', description: '' },
    },
  },

  appUnderMaintenance: {
    isEnabled: false,
    endTime: '',
  },
  memoriesCount: 5,
  subscriptionModalGrowthTag: {
    label: '',
    labelTablet: '',
  },
  docsTemplateCategories: [],
  userback: {
    serviceSurveyId: '',
  },
  imageGenModelRoutes: [],
  startNewMenu: [],
  miniAppsConfig: {
    mainAppFeaturesSection: {
      heading: '',
      features: [],
    },
  },
  externalLinks: {
    SUPPORT_EMAIL: '',
    TERMS_OF_USE: '',
    PRIVACY_POLICY: '',
    VYRO_AI: '',
    HELP_CENTER: '',
    MODELS: '',
    IMAGE_GENERATION_USE_CASES: '',
    IMAGE_GENERATION_HELP: '',
    IMAGINE_CREDITS_TOPUP: '',
    IMAGINE_SUBSCRIPTION: '',
    CHATLY_EXTENSION: '',
  },
  historyFeatures: {
    [FeatureList.AI_CHAT]: {
      label: '',
      icon: '',
    },
    [FeatureList.IMAGE_GENERATION]: {
      label: '',
      icon: '',
    },
    [FeatureList.AI_DOCS]: {
      label: '',
      icon: '',
    },
  },
  teamsConfig: {
    isEnabled: false,
    createTeam: {
      posterUrlLight: '',
      posterUrlDark: '',
      posterUrlLightMobile: '',
      posterUrlDarkMobile: '',
      teamIcons: [],
    },
    inviteMembers: {
      posterUrlLight: '',
      posterUrlDark: '',
    },
  },
  subscriptionSuccessConfig: {
    header: {
      icon: '',
      title: '',
      description: '',
    },
    planDetails: {
      planIcon: '',
      creditIcon: '',
      note: '',
    },
    features: {
      icon: '',
      chatly: [
        {
          icon: '',
          title: '',
          tooltip: '',
        },
      ],
      imagineart: [
        {
          icon: '',
          title: '',
          tooltip: '',
        },
      ],
    },
    poweredByIcons: [],
    socials: [],
  },
  subscriptionPromotionBanner: {
    isEnabled: false,
    chips: [],
    heading1: '',
    heading2: '',
    byLine: '',
    expires: '',
  },
  subscriptionGrowthProModal: {
    isEnabled: false,
    imageDesktop: '',
    imageTablet: '',
  },
  toolsTouchpoint: [],
  teamPlansComparison: [],
  topupsDetails: [],
};
