import type { ChatPresetEnum } from '@repo/constants/chat-presets';
import type { DialogName } from '@repo/constants/dialogs';
import type { FeatureList } from '@repo/constants/features';
import type { BillingInterval } from '@repo/constants/subscription';

import type {
  RevenueCatBillingInterval,
  RevenueCatSubscriptionPlatform,
  SubscriptionProductType,
} from '../subscription';

export enum ClusterPageHeaderNavbarItemType {
  LINK = 'link',
  DROPDOWN = 'dropdown',
  POPUP = 'popup',
}

enum SidebarConfigOnClickType {
  Link = 'link',
  Modal = 'modal',
}

enum SidebarConfigOnClickTarget {
  Self = '_self',
  Blank = '_blank',
}
export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export enum ModelCategory {
  INSTANT = 'Instant',
  PRO = 'Pro',
  LEGACY = 'Legacy',
}

export interface Model {
  model: string;
  name: string;
  detail: string;
  image: string;
  description: string;
  temperature?: number;
  isPro?: boolean;
  default?: boolean;
  reasoningModel?: boolean;
  isOpenAiModel: boolean;
  provider: string;
  category: ModelCategory;
  bannerText?: string;
  isSearchEngineModel?: boolean;
  isNew: boolean;
  tooltipText?: string;
  shouldDisableFileUpload?: boolean;
  presets: PromptPresets;
  dashboardDescription: string;
  utmParam?: string;
  freeUserKey: string;
  guestUserKey: string;
  disclaimer?: string;
  cdgeDisplayName?: string;
}

export interface AuthModalPrompt {
  heading: string;
  description: string;
}

export interface DiscountPercentages {
  quarterly: number;
  yearly: number;
  monthly: number;
}

export interface SubscriptionOffering {
  heading: string;
  description: string;
  isAvailable: boolean;
  comingSoon?: boolean;
}

export interface LandingPageModel {
  name: string;
  chip?: string;
  param: string;
  description: string;
  image: string;
  colSpan: number;
}

export type PresetsTooltipKey = 'fileButton' | 'promptBox';

export type PresetsTooltipContent = Record<PresetsTooltipKey, string>;

export interface Preset {
  promptText: string;
  icon: string;
  showTooltip?: Record<PresetsTooltipKey, boolean>;
  isPro?: boolean;
  prompts: {
    compactPrompt: string;
    detailedPrompt: string;
  }[];
}

export type PromptPresets = {
  [preset in ChatPresetEnum]: Preset;
};
export interface DiscountCouponModalDetails {
  discountPercentage: number;
  coupon: string;
  couponCode: string;
  isActive: boolean;
}

export interface DiscountCouponModals {
  [key: string]: DiscountCouponModalDetails;
}

export interface ModalsToggleConfig {
  releaseAnnouncementModals: {
    [DialogName.ONBOARDING_MODAL]: boolean;
    [DialogName.IMAGE_GEN_ONBOARDING_MODAL]: boolean;
  };

  dailyLimitModals: {
    [DialogName.DAILY_LIMIT]: boolean;
    [DialogName.DISCOUNT_MODAL]: boolean;
  };
  subscriptionModals: {
    [DialogName.PRO_MODAL]: boolean;
    [DialogName.BASIC_TO_STANDARD_MODAL]: boolean;
  };
  growthModals: {
    [DialogName.GROWTH_CAMPAIGN_MODAL]: boolean;
  };
}

export interface LandingPageFooterItemLink {
  title: string;
  baseUrl: string;
  redirectWithAuth: boolean;
  searchParams: {
    [key: string]: string;
  };
}

export interface LandingPageFooterItem {
  title: string;
  links: LandingPageFooterItemLink[];
}

export interface LandingPageFooterCtaContent {
  ctaLabel: string;
  ctaButtonText: string;
  ctaButtonUrl: string;
  animatedCTA: {
    brandName: string;
    ctaText: string;
    ctaUrl: string;
  };
}

export interface LandingPageFooter {
  data: LandingPageFooterItem[];
  marqueeKeywords: string[];
  ctaContent: LandingPageFooterCtaContent;
}

export interface SubscriptionProModalFeature {
  icon: string;
  heading: string;
  description: string;
  isPro: boolean;
  feature?: string;
  planType: string;
  hasInfoTooltip?: boolean;
  tooltipInfo?: {
    title: string;
    description: string;
  };
}

interface HeadingParts {
  start: string;
  middle: string;
  end: string;
}
export interface SubscriptionProModalFeatures {
  paymentCards: string[];
  upgradeSection: {
    headings: {
      [FeatureList.AI_CHAT]: HeadingParts;
      [FeatureList.IMAGE_GENERATION]: HeadingParts;
      [FeatureList.AI_DOCS]: HeadingParts;
    };
  };
  features: SubscriptionProModalFeature[];
}

export interface ShowcaseReviewItem {
  reviewTitle: string;
  ratings: number;
  comment: string;
  name: string;
  jobTitle: string;
  avatar: string;
}

export interface AuthShowCaseReviews {
  data: ShowcaseReviewItem[];
}

export interface AuthShowCaseRatingContent {
  heading: {
    lineOne: string;
    lineTwo: string;
  };
  users: string;
  totalRatings: string;
}

// TODO: UPDATE THIS TYPE FOR NEW TRIGGERS AND FORMAT
export type MessagesForTriggerLoading = Record<string | 'reasoning', string[]>;
export interface SidebarConfig {
  sections: SidebarConfigSection[];
}

interface SidebarConfigSection {
  heading: string;
  items: SidebarConfigSectionItem[];
}

export interface SidebarConfigSectionItem {
  title: string;
  shortTitle: string;
  icon: string;
  onClick: SidebarConfigOnClick;
  newTag: boolean;
  featureFlag?: string;
  beta?: boolean;
}

interface SidebarOnClickSharedProps {
  authAnalyticTrigger: string | null;
  target: SidebarConfigOnClickTarget | null;
}

export type SidebarConfigOnClick = SidebarOnClickSharedProps &
  (
    | {
        type: SidebarConfigOnClickType.Modal;
        isProtected?: boolean;
        value: DialogName;
      }
    | {
        type: SidebarConfigOnClickType.Link;
        value: string;
      }
  );
export interface GlobalBanner {
  enabled: boolean;
  bgColor: string;
  text: string;
  textColor: string;
  name: string;
  promotionText?: string;
  tryNowLink?: string;
  allowedRoutes: string[];
}

export interface ImageGenPresetsItem {
  label: string;
  prompt: string;
  icon: string;
  model: string;
}

export interface ImageGenPresets {
  label: string;
  image: string;
  isPro: boolean;
  presets: ImageGenPresetsItem[];
}

export interface ImageGenModelItem {
  name: string;
  value: number;
  image: string;
  toolTip: string;
  isPro: boolean;
  default: boolean;
  model: string;
  description: string;
  bannerText: string;
  isNew: boolean;
  creditCount: number;
  toBeDeductedCredits: number;
  isSvg: boolean;
  styleId: string;
  aspectRatios: string[];
  hasCustomDashboard: boolean;
  is4k: boolean;
}

export type ImageGenModels = ImageGenModelItem[];

export enum ImageAspectRatioOrientationKey {
  Portrait = 'portrait',
  Landscape = 'landscape',
  Square = 'square',
}

export type ImageAspectRatioOrientation = {
  [Key in ImageAspectRatioOrientationKey]: string;
};

export interface ImageGenAspectRatioItem {
  label: string;
  value: string;
  default?: boolean;
  orientation: ImageAspectRatioOrientationKey;
  isDisabled?: boolean;
}

export type ImageGenAspectRatios = ImageGenAspectRatioItem[];
interface SubscriptionComparisonPlan {
  name: string;
  company: string;
  price: string;
  logo: string;
}

export interface SubscriptionComparison {
  totalCost: number;
  plans: SubscriptionComparisonPlan[];
}

interface SubscriptionFeaturesIcon {
  currentApp?: string;
  competitor?: string;
}

interface SubscriptionFeaturesText {
  currentApp?: string;
  competitor?: string;
}

export interface SubscriptionFeatureSection {
  modelIcon?: string;
  name: string;
  icon?: SubscriptionFeaturesIcon;
  text?: SubscriptionFeaturesText;
}

export interface SubscriptionFeatures {
  [section: string]: SubscriptionFeatureSection[];
}

export interface LandingPageAssets {
  hero: string;
  footer: string;
}

export interface FeatureLimits {
  [FeatureList.AI_CHAT]: number | null;
  [FeatureList.IMAGE_GENERATION]: number;
}

export type UserSubscriptionLimits = {
  [billingInterval in BillingInterval]: {
    [subscriptionType in SubscriptionProductType]: FeatureLimits;
  };
};

export interface OnboardingModalItem {
  heading: string;
  showLive: boolean;
  description: string;
  poster: string;
  video: string;
  videoHasSound?: boolean;
}

export interface OnboardingModalFeature {
  path: string;
  key: string;
  redirectHref?: string;
  items: OnboardingModalItem[];
}

export interface OnboardingModal {
  feature: OnboardingModalFeature[];
  merger: OnboardingModalFeature;
}

export type ImageGenOnboardingModal = Omit<OnboardingModal, 'merger'>;

export interface DailyLimitSingleBrandFeature {
  title: string;
  icon: string;
}

export type DailyLimitBrandFeatures = DailyLimitSingleBrandFeature[];

export interface Branding {
  logos: Record<FeatureList, string>;
}

export interface ClusterPagesConfig {
  animatedFooterBgVideoUrl: string;
}

export interface MobileAppDownload {
  link: string;
  qr: string;
  urlScheme: string;
  androidLink: string;
  iosLink: string;
}

export interface GrowthCampaignModalStepAsset {
  poster: string;
  video: string;
}

export interface GrowthCampaignModalStep {
  asset: GrowthCampaignModalStepAsset;
  title: string;
  description: string;
}

export type GrowthCampaignModalSteps = GrowthCampaignModalStep[];

export interface RevenueCatSubscriptionLimits {
  [RevenueCatSubscriptionPlatform.PLAY_STORE]: PackageLimits;
  [RevenueCatSubscriptionPlatform.APP_STORE]: PackageLimits;
}

interface PackageLimits {
  [RevenueCatBillingInterval.WEEKLY]?: Limits;
  [RevenueCatBillingInterval.YEARLY]?: Limits;
  [RevenueCatBillingInterval.WEEKLY_STANDARD]?: Limits;
  [RevenueCatBillingInterval.YEARLY_STANDARD]?: Limits;
}

interface Limits {
  aiChat: number | null;
  imageGeneration: number | null;
  searchEngine: number | null;
}

interface SubscriptionPlansFeaturesItem {
  isAvailable: boolean;
  description: string;
  minimumCreditCount?: number;
  hasInfoTooltip?: boolean;
  tooltipInfo?: string;
}

export interface SubscriptionPlansFeatures {
  [SubscriptionProductType.FREE]: SubscriptionPlansFeaturesItem[];
  [SubscriptionProductType.STARTER]: SubscriptionPlansFeaturesItem[];
  [SubscriptionProductType.BASIC]: SubscriptionPlansFeaturesItem[];
  [SubscriptionProductType.STANDARD]: SubscriptionPlansFeaturesItem[];
  [SubscriptionProductType.PRO]: SubscriptionPlansFeaturesItem[];
  [SubscriptionProductType.VYRO]: SubscriptionPlansFeaturesItem[];
  [SubscriptionProductType.TEAMS_CREATOR]: SubscriptionPlansFeaturesItem[];
  [SubscriptionProductType.TEAMS_SCALE]: SubscriptionPlansFeaturesItem[];
}

export enum PlanComparisonFeatureDetailsKey {
  USAGE_CAPACITY = 'Usage Capacity',
  SUPPORTED_MODELS = 'Supported Models',
  CHAT_WITH_IMAGES = 'Chat with Images',
  CHAT_WITH_LINKS = 'Chat with Links',
  CHAT_WITH_PDF_AND_EXCEL = 'Chat with PDF and Excel',
  UTILITIES = 'Utilities',
  NUMBER_OF_CREDITS = 'Number of Credits',
}

export interface FeatureDetails {
  available: Available[];
  label: string;
  feature: FeatureList;
  details: Details;
  minimumCreditCount: number;
}

interface Details {
  [PlanComparisonFeatureDetailsKey.SUPPORTED_MODELS]: ModelValues[];
  PlanComparisonFeatureDetailsKey: string[];
}

export enum ModelValues {
  All = 'ALL',
  Free = 'FREE',
  Pro = 'PRO',
  None = 'NONE',
  Limited = 'LIMITED',
}

type Available =
  | {
      type: 'icon';
      availability: boolean;
    }
  | {
      type: 'text';
      availability: string;
    };

export interface SubscriptionPopupReviews {
  id: number;
  review: string;
  name: string;
  job: string;
  image: string;
}

export interface SubscriptionPlans {
  planKey: keyof typeof SubscriptionProductType;
  utmPlan: string;
  validForDays: number;
  isActive: boolean;
}

export interface DiscountModalOfferings {
  discountPercentage: number;
  features: string[];
}

export interface ForcedThemeRoutes {
  pathname: string;
  exact: boolean;
  forcedTheme: 'light' | 'dark';
  dynamic: boolean;
}

export interface FeatureFlags {
  [key: string]: {
    isEnabled: boolean;
    paths: {
      isEnabledForAll: boolean;
      allowedRoutes: string[];
      shouldMatchExact: boolean;
    };
  };
}

export interface SubscriptionBasicToStandardModal {
  models: string[];
  features: string[];
}

export interface ProductSection {
  title: string;
  seeAll?: {
    label: string;
    href: string;
    target: string;
  };
  features: {
    image: string;
    heading: string;
    description?: string;
    href: string;
    target: string;
  }[];
}

interface ClusterPagesHeaderNavbarItemLink {
  type: ClusterPageHeaderNavbarItemType.LINK;
  name: string;
  href: string;
  target: string;
}
interface ClusterPagesHeaderNavbarItemDropdown {
  type: ClusterPageHeaderNavbarItemType.DROPDOWN;
  name: string;
  sections: ProductSection[];
}
interface ClusterPagesHeaderNavbarItemPopup {
  type: ClusterPageHeaderNavbarItemType.POPUP;
  name: string;
}

export interface ClusterPagesHeaderConfig {
  navbar: (
    | ClusterPagesHeaderNavbarItemLink
    | ClusterPagesHeaderNavbarItemDropdown
    | ClusterPagesHeaderNavbarItemPopup
  )[];
}

export enum SocialLinksEnum {
  INSTAGRAM = 'instagram',
  TWITTER = 'x',
  YOUTUBE = 'youtube',
  EMAIL = 'email',
}

export interface SocialLinks {
  name: SocialLinksEnum;
  icon: string;
  link: string;
}

export interface SupportResources {
  icon: string;
  title: string;
  description: string;
  link: string;
}

export interface ImageGenCustomDashboardConfig {
  name: string;
  utm_model: string;
  styleId: string;
  description: string;
  image: string;
  creationSteps: {
    title: string;
    steps: {
      title: string;
      description: string;
      video: string;
      image: string;
    }[];
  };
  presetList: {
    title: string;
    presets: ImageGenPresets[];
  };
  modelInfo: {
    title: string;
    cards: {
      title: string;
      description: string;
      image: string;
      video: string;
      buttonText: string;
    }[];
  };
}

export interface GlobalConfig {
  teams: {
    maxOrgsPerUser: number;
  };
  imageGen: {
    credits: {
      backgroundRemover: number;
      upscaler: number;
      minimum: number;
    };
    defaults: {
      autoModelStyleId: string;
      defaultEditModelStyleId: string;
    };
  };
  aiDocs: {
    credits: {
      minimum: number;
    };
  };
}

export interface AuthShowcase {
  mainIcon: string;
  modelIcons: string[];
  content: {
    titleLine1: string;
    titleLine2: string;
    typewriterWords: string[];
    description: string;
  };
}

export interface ToolCalls {
  allTools: string[];
  webSearch: string;
  docsWebSearch: string;
  imageGeneration: string;
  rag: string;
  webScrapper: string;
  structure: string;
  plan: string;
  docsScrapper: string;
  docsRag: string;
}

export interface UtmCoupons {
  [key: string]: DiscountCouponModalDetails;
}

export interface PromotionBanner {
  popupBanner: {
    isEnabled: boolean;
    coupon: string;
    couponCode: string;
    discountPercentage: number;
    title: string;
    description: string;
    buttonText: string;
    image: string;
  };
}

export interface Greetings {
  chat: string[];
  imageGen: string[];
  docs: string[];
}

export interface HandOffCard {
  image: string;
  title: string;
  description: string;
}

export type HandOffCards = Record<'sheets' | 'slides', HandOffCard>;

export type HandOffMessages = Record<'sheets' | 'slides' | 'image', string>;

export interface HandOffConfig {
  messages: HandOffMessages;
  cards: HandOffCards;
}

export interface AppUnderMaintenance {
  isEnabled: boolean;
  endTime: string;
}

export interface SubscriptionModalGrowthTag {
  labelTablet: string;
  label: string;
}

export interface Userback {
  serviceSurveyId: string;
}

export interface StartNewMenuOption {
  title: string;
  subTitle: string;
  icon: string;
  link: string;
  target: string;
  newTag?: boolean;
  isPro?: boolean;
  presetTitle?: string;
}

export interface MiniAppsConfig {
  mainAppFeaturesSection: {
    heading: string;
    features: {
      name: string;
      url: string;
      image: string;
      icon: string;
    }[];
  };
}

export interface ExternalLinks {
  SUPPORT_EMAIL: string;
  TERMS_OF_USE: string;
  PRIVACY_POLICY: string;
  VYRO_AI: string;
  HELP_CENTER: string;
  MODELS: string;
  IMAGE_GENERATION_USE_CASES: string;
  IMAGE_GENERATION_HELP: string;
  IMAGINE_SUBSCRIPTION: string;
  IMAGINE_CREDITS_TOPUP: string;
  CHATLY_EXTENSION: string;
}

export interface HistoryFeatures {
  [FeatureList.AI_CHAT]: HistoryFeatureItem;
  [FeatureList.IMAGE_GENERATION]: HistoryFeatureItem;
  [FeatureList.AI_DOCS]: HistoryFeatureItem;
}

interface HistoryFeatureItem {
  label: string;
  icon: string;
}

export interface SubscriptionPromotionBanner {
  isEnabled: boolean;
  chips: Chip[];
  heading1: string;
  heading2: string;
  byLine: string;
  expires: string;
}

interface Chip {
  icon: string;
  text: string;
}

export interface SubscriptionGrowthProModal {
  isEnabled: boolean;
  imageDesktop: string;
  imageTablet: string;
}

export interface TeamsConfig {
  isEnabled: boolean;
  createTeam: {
    posterUrlLight: string;
    posterUrlDark: string;
    posterUrlLightMobile: string;
    posterUrlDarkMobile: string;
    teamIcons: string[];
  };
  inviteMembers: {
    posterUrlLight: string;
    posterUrlDark: string;
  };
}

export interface SubscriptionSuccessFeaturesItem {
  icon: string;
  title: string;
  tooltip: string;
}

export interface SubscriptionSuccessConfig {
  header: {
    icon: string;
    title: string;
    description: string;
  };
  planDetails: {
    planIcon: string;
    creditIcon: string;
    note: string;
  };
  features: {
    icon: string;
    chatly: SubscriptionSuccessFeaturesItem[];
    imagineart: SubscriptionSuccessFeaturesItem[];
  };
  poweredByIcons: string[];
  socials: { icon: string; href: string }[];
}

export interface ToolsTouchpoint {
  title: string;
  subTitle: string;
  icon: string;
  link: string;
  target: string;
  isPro: boolean;
  presetTitle?: string;
  visibleOnRoute: string[];
  isSvg: boolean;
  isImagine: boolean;
  styleId?: number;
}

export interface TopupsDetailsFeatureItem {
  label: string;
  icon: string;
  secondaryLabel: string;
  minimumCreditCount: number;
  feature: FeatureList;
}

export interface TopupsDetails {
  tokens: number;
  tag: string;
  perDollarCredits: number;
  originalPrice?: string;
  discountPercent?: string;
  features: TopupsDetailsFeatureItem[];
}
