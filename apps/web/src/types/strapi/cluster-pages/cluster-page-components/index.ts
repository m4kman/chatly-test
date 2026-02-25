import type { ChatPresetEnum } from '@repo/constants/chat-presets';

import type { BannerCard, Blog } from '../../blogs';
import type {
  Icon,
  Image,
  Logo,
  Media,
  ModelImage,
  Video,
} from '../utility-types';

export interface AiToolsFooterSection {
  id: number;
  title: string;
  buttonText: string;
  image: Image;
}

export interface FooterSection {
  id: number;
  buttonText: string;
  buttonUrl?: string;
  video: Video;
  image?: Image;
  title?: string;
  subtitle?: string;
}

export interface FaqSection {
  id: number;
  title: string;
  subtitle: string;
  faqs: Faq[];
}

interface Faq {
  id: number;
  question: string;
  answer: string;
}

export interface TestimonialsSection {
  id: number;
  title: string;
  subtitle: string;
  testimonials: Testimonial[];
}

interface Testimonial {
  id: number;
  name: string;
  title: string;
  testimonial: string;
  image: Image;
  company?: string;
  companyLogo?: Image;
}

export interface SubscriptionSection {
  id: number;
  title: string;
  subtitle: string;
}

export interface AppFeatureTemplatesSection {
  id: number;
  title: string;
  subtitle: string;
  loadMoreButtonText: string;
  docTemplateCategoryToShow: string;
}

export interface FeaturesSection {
  id: number;
  title: string;
  subtitle: string;
  features: Feature[];
  ctaButtonText?: string;
  ctaButtonUrl?: string;
}

export interface Feature {
  id: number;
  title: string;
  subtitle: string;
  image: Image;
  buttonText: string;
  buttonUrl: string;
  badgeText: string;
}

export interface ModelCardsSection {
  id: number;
  title: string;
  subtitle: string;
  modelCategory?: string;
  buttonText?: string;
  modelCards: ModelCard[];
}

export interface ModelCard {
  id: number;
  modelName: string;
  description: string;
  link: string;
  icon: Icon;
  modelImage: ModelImage;
  modelProvider: string;
  linkText?: string;
  chipText?: string;
}

export interface PromptsSection {
  id: number;
  title: string;
  subtitle: string;
  promptsMarquees: PromptsMarquee[];
}

interface PromptsMarquee {
  id: number;
  prompts: Prompt[];
}

interface Prompt {
  id: number;
  prompt: string;
  promptTitle: string;
  model?: string;
}

export interface GridSection {
  id: number;
  gridItems: GridItem[];
}

interface GridItem {
  id: number;
  title: string;
  description: string;
  button: string;
  buttonUrl: string;
  media: Media;
  icons?: Icon[];
}

export interface SolutionsSection {
  id: number;
  buttonText: string;
  solutions: Solution[];
}

interface Solution {
  id: number;
  title: string;
  subtitle: string;
  video: Video;
  image: Image;
}

export interface SegmentedControl {
  id: number;
  title: string;
  subtitle: string;
  tabs: Tab[];
}

export interface Tab {
  id: number;
  title: string;
  icon: Icon;
  image: Image;
}

export interface BrandsMarqueeSection {
  id: number;
  title: string;
  logos: Logo[];
}

export interface HeroSection {
  id: number;
  title: string;
  presets?: Preset[];
  subtitle?: string;
  chatTitle?: string;
  modelName?: string;
  breadcrumbs?: {
    id: number;
    breadcrumbItem: BreadcrumbItem[];
  };
  bgImage?: Image;
  disclaimerText?: string;
  promptBoxPlaceholders?: string[];
  ctaButtonText?: string;
  ctaButtonUrl?: string;
}

export interface Preset {
  id: number;
  title: keyof typeof ChatPresetEnum;
  isPro: boolean | null;
  icon: string;
}

export interface ImageGenerationHeroSection {
  id: number;
  title: string;
  subtitle: string;
  buttonText: string;
  buttonUrl: string;
  images: Image[];
}

export interface ImageCreationSection {
  id: number;
  title: string;
  subtitle: string;
  imageGenerationCards: ImageGenerationCard[];
  ctaButtonText: string;
  ctaButtonUrl: string;
}

export interface ImageGenerationCard {
  id: number;
  prompt: string;
  image: string;
  aspect_ratio: string;
  style_id: string;
  blurhash: string;
}

export interface ImageGeneratorCategoryCard {
  id: number;
  category: string;
  categoryBgImage: Image;
}

export interface ImageGeneratorCategorySection {
  id: number;
  title: string;
  subtitle: string;
  imageGenerationCards: ImageGeneratorCategoryCard[];
  ctaButtonText: string;
  ctaButtonUrl: string;
}

export interface AiToolsSection {
  id: number;
  title: string;
  subtitle: string;
  tools: AiToolCard[];
  buttonText: string;
  buttonUrl: string;
}

export interface AiToolCard {
  id: number;
  title: string;
  subtitle: string;
  image: Image;
  toolUrl: string;
}

export interface ModelsheroSection {
  id: number;
  title: string;
  subtitle: string;
  modelsCountText: string;
  modelCards: ModelCard[];
}

export interface ModelsOverviewSection {
  id: number;
  title: string;
  subtitle: string;
  modelCardsSection: ModelCardsSection[];
}

export interface ModelUsecaseTab {
  id: number;
  relatedUsecaseCardHeading: string;
  tabTitle: string;
}

export interface ModelUsecase {
  id: number;
  heading: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  video: Video;
  image: Image;
  mobileScreenImage: Image;
  mobileScreenVideo: Video;
}

export interface ModelsUsecaseSection {
  id: number;
  title: string;
  subtitle: string;
  usecaseTabs: ModelUsecaseTab[];
  usecases: ModelUsecase[];
  shouldUseImages: boolean;
}

export interface BreadcrumbItem {
  id: number;
  pageTitle: string;
  pageLink: string;
}

export interface BenefitsSection {
  id: number;
  title: string;
  subtitle: string;
  benefitItems: BenefitItem[];
}

export interface BenefitItem {
  id: number;
  title: string;
  subtitle: string;
  icon: Icon;
}

export interface ComparisionTable {
  id: number;
  title: string;
  subtitle: string;
  columns: Column[];
  sections: Section[];
}

export interface Section {
  id: number;
  heading: string;
  rows: Row[];
}

interface Row {
  id: number;
  title: string;
  cellValues: boolean[];
}

interface Column {
  id: number;
  name: string;
  company: string;
  price: string;
  priceDuration?: string;
  image: Image;
}

export interface OfferingCardsSection {
  id: number;
  title: string;
  subtitle: string;
  offeringCard: OfferingCard[];
  ctaButtonText?: string;
  ctaButtonUrl?: string;
}

export interface OfferingCard {
  id: number;
  title: string;
  description: string;
  image: Image;
}

export interface MarketingCardsSection {
  id: number;
  title: string;
  subtitle: string;
  marketingCard: MarketingCard[];
}

export interface MarketingCard {
  id: number;
  title: string;
  description: string;
  image: Image;
}

export interface BlogsSection {
  id: number;
  title: string;
  subtitle: string;
  showMoreButtonText: string;
  showLessButtonText: string;
  relatedBlogs?: Blog[];
  relatedBlogsTitle?: string;
}

export interface BlogsHomepageHeroSection {
  id: number;
  chipText: string;
  description: string;
}

export interface OtherToolsInfoSection {
  id: number;
  title: string;
  items?: {
    id: number;
    pageTitle: string;
    pageLink: string;
  }[];
}

export interface InfoSection {
  id: number;
  title: string;
  description: string;
}

export interface FeaturedModelsBanner {
  id: number;
  title: string;
  subtitle: string;
  bannerCards: BannerCard[];
  bannerCtaText: string;
  bannerCtaUrl: string;
  extraModelsCount?: string;
  extraModelsLabel?: string;
}
