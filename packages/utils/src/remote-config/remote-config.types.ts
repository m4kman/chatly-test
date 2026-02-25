import type {
  AppUnderMaintenance,
  AuthShowcase,
  AuthShowCaseRatingContent,
  AuthShowCaseReviews,
  Branding,
  ClusterPagesConfig,
  ClusterPagesHeaderConfig,
  DailyLimitBrandFeatures,
  DiscountCouponModals,
  DiscountModalOfferings,
  DiscountPercentages,
  ExternalLinks,
  FAQ,
  FeatureDetails,
  FeatureFlags,
  ForcedThemeRoutes,
  GlobalBanner,
  GlobalConfig,
  Greetings,
  GrowthCampaignModalSteps,
  HandOffConfig,
  HistoryFeatures,
  ImageGenAspectRatios,
  ImageGenCustomDashboardConfig,
  ImageGenModels,
  ImageGenOnboardingModal,
  ImageGenPresets,
  LandingPageAssets,
  LandingPageFooter,
  LandingPageModel,
  MessagesForTriggerLoading,
  MiniAppsConfig,
  MobileAppDownload,
  ModalsToggleConfig,
  Model,
  OnboardingModal,
  PresetsTooltipContent,
  PromotionBanner,
  PromptPresets,
  ShowcaseReviewItem,
  SidebarConfig,
  SocialLinks,
  StartNewMenuOption,
  SubscriptionBasicToStandardModal,
  SubscriptionComparison,
  SubscriptionFeatures,
  SubscriptionGrowthProModal,
  SubscriptionModalGrowthTag,
  SubscriptionOffering,
  SubscriptionPlans,
  SubscriptionPlansFeatures,
  SubscriptionPopupReviews,
  SubscriptionProModalFeatures,
  SubscriptionPromotionBanner,
  SubscriptionSuccessConfig,
  SupportResources,
  TeamsConfig,
  ToolCalls,
  ToolsTouchpoint,
  TopupsDetails,
  Userback,
  UserSubscriptionLimits,
  UtmCoupons,
} from '@repo/types/remote-config';

export interface RemoteConfigClientState {
  appUnderMaintenance: AppUnderMaintenance;
  faqs: FAQ[];
  models: Model[];
  defaultIGTouchpointModel: string;
  discountPercentages: DiscountPercentages;
  discountCouponModalsConfig: DiscountCouponModals;
  subscriptionOfferings: SubscriptionOffering[];
  landingPageModels: LandingPageModel[];
  presetsTooltipContent: PresetsTooltipContent;
  promptPresets: PromptPresets;
  modalsToggleConfig: ModalsToggleConfig;
  landingPageFooter: LandingPageFooter;
  sidebar: SidebarConfig;
  authShowcaseReviews: AuthShowCaseReviews;
  authShowcaseRatingContent: AuthShowCaseRatingContent;
  isHistoryActive: boolean;
  contextWindow: number;
  messagesForTriggerLoading: MessagesForTriggerLoading;
  globalBanner: GlobalBanner;
  branding: Branding;
  clusterPagesConfig: ClusterPagesConfig;
  imageGenPresets: ImageGenPresets[];
  imageGenModels: ImageGenModels;
  imageGenAspectRatios: ImageGenAspectRatios;
  subscriptionComparison: SubscriptionComparison;
  subscriptionFeatures: SubscriptionFeatures;
  landingPageAssets: LandingPageAssets;
  userSubscriptionLimits: UserSubscriptionLimits;
  onboardingModal: OnboardingModal;
  dailyLimitBrandFeatures: DailyLimitBrandFeatures;
  discountModalOfferings: DiscountModalOfferings[];
  mobileAppDownload: MobileAppDownload;
  showMobileAppBanner: boolean;
  growthCampaignModalSteps: GrowthCampaignModalSteps;
  growthCampaignModalReviews: ShowcaseReviewItem[];
  feedbackMessages: string[];
  subscriptionPlansFeatures: SubscriptionPlansFeatures;
  plansComparison: FeatureDetails[];
  subscriptionFAQs: FAQ[];
  subscriptionPopupReviews: SubscriptionPopupReviews[];
  subscriptionPlans: SubscriptionPlans[];
  subscriptionStandardModalFeatures: SubscriptionProModalFeatures;
  subscriptionBasicModalFeatures: SubscriptionProModalFeatures;
  forcedThemeRoutes: ForcedThemeRoutes[];
  featureFlags: FeatureFlags;
  subscriptionBasicToStandardModal: SubscriptionBasicToStandardModal;
  clusterPagesHeaderConfig: ClusterPagesHeaderConfig;
  freeMediaTokens: number;
  socialLinks: SocialLinks[];
  supportResources: SupportResources[];
  imageGenOnboardingModal: ImageGenOnboardingModal;
  imageGenCustomDashboardConfig: ImageGenCustomDashboardConfig[];
  globalConfig: GlobalConfig;
  ltmCount: number;
  authShowcase: AuthShowcase;
  toolCalls: ToolCalls;
  imageGenModelRoutes: string[];
  utmCoupons: UtmCoupons;
  promotionBanner: PromotionBanner;
  greetings: Greetings;
  handOffConfig: HandOffConfig;
  memoriesCount: number;
  subscriptionModalGrowthTag: SubscriptionModalGrowthTag;
  docsTemplateCategories: string[];
  userback: Userback;
  startNewMenu: StartNewMenuOption[];
  miniAppsConfig: MiniAppsConfig;
  externalLinks: ExternalLinks;
  historyFeatures: HistoryFeatures;
  teamsConfig: TeamsConfig;
  subscriptionSuccessConfig: SubscriptionSuccessConfig;
  subscriptionPromotionBanner: SubscriptionPromotionBanner;
  subscriptionGrowthProModal: SubscriptionGrowthProModal;
  toolsTouchpoint: ToolsTouchpoint[];
  teamPlansComparison: FeatureDetails[];
  topupsDetails: TopupsDetails[];
}

export interface RemoteConfigServerState {
  isAppDown: boolean;
  supportBlogs: string[];
}

export interface RemoteConfigState {
  client: RemoteConfigClientState;
  server: RemoteConfigServerState;
}
