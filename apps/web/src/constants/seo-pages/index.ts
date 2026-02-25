import type { AiChat } from '@/types/strapi/cluster-pages/ai-chat';
import type { AiDocumentGeneratorPage } from '@/types/strapi/cluster-pages/ai-document-generator';
import type { AiImageGeneratorPage } from '@/types/strapi/cluster-pages/ai-image-generation';
import type { AiModels } from '@/types/strapi/cluster-pages/ai-models';
import type { AiTools } from '@/types/strapi/cluster-pages/ai-tools';
import type { BlogHome } from '@/types/strapi/cluster-pages/blog-home';
import type { IgModels } from '@/types/strapi/cluster-pages/ig-models';
import type { ModelsPage } from '@/types/strapi/cluster-pages/models-page';

export const MODELS_PAGE_SECTIONS: (keyof AiModels)[] = [
  'heroSection',
  'brandsMarqueeSection',
  'gridSection',
  'featuresSection',
  'benefitsSection',
  'faqSection',
  'footerSection',
];

export const IG_MODELS_PAGE_SECTIONS: (keyof IgModels)[] = [
  'heroSection',
  'brandsMarqueeSection',
  'useCaseSection',
  'zFoldSection',
  'modelCapabilitiesSection',
  'modelBenchmarksSection',
  'featuresSection',
  'testimonialsSection',
  'faqSection',
  'footerSection',
];

export const MODEL_PAGE_SECTIONS: (keyof ModelsPage)[] = [
  'heroSection',
  'overviewSection',
  'usecaseSection',
  'usecasesCarouselSection',
  'featuresSection',
  'footerSection',
];

export const AI_CHAT_SECTIONS: (keyof AiChat)[] = [
  'heroSection',
  'brandsMarqueeSection',
  'marketingCardsSection',
  'solutionsSection',
  'offeringCardsSection',
  'promptsSection',
  'modelCardsSection',
  'featuresSection',
  'testimonialsSection',
  'faqSection',
  'footerSection',
];

export const AI_TOOLS_SECTIONS: (keyof AiTools)[] = [
  'brandsMarqueeSection',
  'solutionsSection',
  'testimonialsSection',
  'faqSection',
  'footerSection',
  'infoSection',
  'otherToolsInfoSection',
  'featuresSection',
];

export const BLOG_HOMEPAGE_SECTIONS: (keyof BlogHome)[] = [
  'blogsHomepageHeroSection',
  'latestBlogsSection',
  'blogsByTopicSection',
  'footerSection',
];

export const AI_IMAGE_GENERATOR_PAGE_SECTIONS: (keyof AiImageGeneratorPage)[] =
  [
    'heroSection',
    'imageCreationSection',
    'brandsMarqueeSection',
    'featuresSection',
    'benefitsSection',
    'imageGeneratorCategorySection',
    'imageGenerationFeatures',
    'chatlyModels',
    'testimonialsSection',
    'subscriptionSection',
    'supportBlogs',
    'aiToolsSection',
    'faqSection',
    'footerSection',
  ];

export const AI_DOCUMENT_GENERATOR_PAGE_SECTIONS: (keyof AiDocumentGeneratorPage)[] =
  [
    'heroSection',
    'brandsMarqueeSection',
    'offeringsSection',
    'featuresSection',
    'generateDocsSection',
    'docsTemplatesSection',
    'userBasedFeaturesSection',
    'benefitsSection',
    'testimonialsSection',
    'integratedModelsBanner',
    'faqSection',
    'footerSection',
  ];

export const SEO_PAGE_TEMPLATES = {
  AI_MODELS: 'ai-models',
  IG_MODELS: 'ig-models',
  MODELS_PAGE: 'models-page',
  AI_CHAT: 'ai-chat',
  BLOG: 'blog',
  AI_TOOLS: 'ai-tools',
  IMAGE_GENERATOR_PAGE: 'image-generation-page',
  AI_DOCS_PAGE: 'ai-docs',
  AI_DOCS_CATEGORY_PAGE: 'ai-docs-category-page',
} as const;

export const SEO_PAGES_WITHOUT_SLUG = {
  MODELS_PAGE: 'models',
  IMAGE_GENERATOR_PAGE: 'ai-image-generator',
  AI_DOCUMENT_GENERATOR_PAGE: 'ai-document-generator',
  NEWS: 'news',
  BLOG: 'blog',
} as const;
