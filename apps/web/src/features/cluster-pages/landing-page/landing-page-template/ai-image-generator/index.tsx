import type { FC } from 'react';
import type { AiImageGeneratorPage } from '@/types/strapi/cluster-pages/ai-image-generation';

import { extractRequiredFields } from '@repo/utils/object';
import { notFound } from 'next/navigation';
import { AI_IMAGE_GENERATOR_PAGE_SECTIONS } from '@/constants/seo-pages';
import { AiToolsSection } from '@/features/cluster-pages/ai-image-generator/ai-tools-section';
import { BrandsBanner } from '@/features/cluster-pages/ai-image-generator/brands-banner';
import { ChatlyModelsSection } from '@/features/cluster-pages/ai-image-generator/chatly-models-section';
import { HeroSection } from '@/features/cluster-pages/ai-image-generator/hero-section';
import { ImageCreationFeaturesSection } from '@/features/cluster-pages/ai-image-generator/image-creation-features-section';
import { ImageCreationSection } from '@/features/cluster-pages/ai-image-generator/image-creation-section';
import { ImageGeneratorCategorySection } from '@/features/cluster-pages/ai-image-generator/image-generator-category-section';
import { SubscriptionSection } from '@/features/cluster-pages/ai-image-generator/subscription-section';
import { SupportBlogsSection } from '@/features/cluster-pages/ai-image-generator/support-blogs-section';
import { BenefitsSection } from '@/features/cluster-pages/common/benefits-section';
import { FAQSection } from '@/features/cluster-pages/common/faq-section';
import { GradientFooterSection } from '@/features/cluster-pages/common/gradient-footer-section';
import { ZFoldSection } from '@/features/cluster-pages/common/z-fold-section';
import { TestimonialsSection } from '@/features/cluster-pages/landing-page/testimonials-section';

interface AiImageGeneratorTemplateProps {
  template: AiImageGeneratorPage;
}

export const AiImageGeneratorTemplate: FC<AiImageGeneratorTemplateProps> = ({
  template,
}) => {
  const [
    {
      heroSection,
      brandsMarqueeSection,
      imageCreationSection,
      featuresSection,
      benefitsSection,
      imageGeneratorCategorySection,
      imageGenerationFeatures,
      chatlyModels,
      testimonialsSection,
      subscriptionSection,
      supportBlogs,
      aiToolsSection,
      faqSection,
      footerSection,
    },
    isPropertyMissing,
  ] = extractRequiredFields(template, AI_IMAGE_GENERATOR_PAGE_SECTIONS);

  if (isPropertyMissing) {
    return notFound();
  }

  return (
    <>
      <HeroSection
        title={heroSection.title}
        subtitle={heroSection.subtitle ?? ''}
      />
      <ImageCreationSection {...imageCreationSection} />
      <BrandsBanner
        id={brandsMarqueeSection.id}
        title={brandsMarqueeSection.title}
        logos={brandsMarqueeSection.logos}
      />
      <ZFoldSection
        title={featuresSection.title}
        subtitle={featuresSection.subtitle}
        items={featuresSection.features}
        variant="aiImageGenerator"
      />
      <BenefitsSection
        id={benefitsSection.id}
        benefitItems={benefitsSection.benefitItems}
        subtitle={benefitsSection.subtitle}
        title={benefitsSection.title}
        variant="aiImageGenerator"
      />
      <ImageGeneratorCategorySection {...imageGeneratorCategorySection} />
      <ImageCreationFeaturesSection
        id={imageGenerationFeatures.id}
        title={imageGenerationFeatures.title}
        subtitle={imageGenerationFeatures.subtitle}
        features={imageGenerationFeatures.features}
      />
      <ChatlyModelsSection
        title={chatlyModels.title}
        subtitle={chatlyModels.subtitle}
        modelCards={chatlyModels.modelCards}
        buttonText={chatlyModels.buttonText ?? ''}
      />
      <TestimonialsSection
        {...testimonialsSection}
        variant="aiImageGenerator"
      />
      <SubscriptionSection
        id={subscriptionSection.id}
        title={subscriptionSection.title}
        subtitle={subscriptionSection.subtitle}
      />
      <SupportBlogsSection
        title={supportBlogs.title}
        subtitle={supportBlogs.subtitle}
        supportBlogsTitle={supportBlogs.relatedBlogsTitle ?? ''}
        supportBlogs={supportBlogs.relatedBlogs ?? []}
      />
      <AiToolsSection
        title={aiToolsSection.title}
        subtitle={aiToolsSection.subtitle}
        tools={aiToolsSection.tools}
        buttonText={aiToolsSection.buttonText}
        buttonUrl={aiToolsSection.buttonUrl}
      />
      <FAQSection {...faqSection} variant="aiImageGenerator" />
      <GradientFooterSection
        title={footerSection.title ?? ''}
        subtitle={footerSection.subtitle ?? ''}
        buttonText={footerSection.buttonText}
      />
    </>
  );
};
