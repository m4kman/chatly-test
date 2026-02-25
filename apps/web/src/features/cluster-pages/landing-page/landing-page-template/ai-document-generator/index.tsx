import type { FC } from 'react';

import type { AiDocumentGeneratorPage } from '@/types/strapi/cluster-pages/ai-document-generator';
import type { DocsTemplate } from '@/types/strapi/docs-template';
import { FeatureList } from '@repo/constants/features';
import { getRemoteConfigState } from '@repo/utils/remote-config';
import { DocsTemplatesSection } from '@/features/cluster-pages/ai-document-generator/docs-templates-section';
import { FeaturedModelsBanner } from '@/features/cluster-pages/ai-document-generator/featured-models-banner';
import { FeaturesSection } from '@/features/cluster-pages/ai-document-generator/features-section';
import { FooterSection } from '@/features/cluster-pages/ai-document-generator/footer-section';
import { GenerateDocsSection } from '@/features/cluster-pages/ai-document-generator/generate-docs-section';
import { HeroSection } from '@/features/cluster-pages/ai-document-generator/hero-section';
import { OfferingCardsSection } from '@/features/cluster-pages/ai-document-generator/offering-cards-section';
import { TestimonialsSection } from '@/features/cluster-pages/ai-document-generator/testimonials-section';
import { UserBasedFeaturesSection } from '@/features/cluster-pages/ai-document-generator/user-based-features-section';
import { BenefitsSection } from '@/features/cluster-pages/common/benefits-section';
import { BrandsBanner } from '@/features/cluster-pages/common/brands-banner';
import { FAQSection } from '@/features/cluster-pages/common/faq-section';
import { getDocsTemplates } from '@/services/strapi-services/docs-template-service';

interface AiDocumentGeneratorTemplateProps {
  template: AiDocumentGeneratorPage;
  isCategoryPage?: boolean;
}
export const AiDocumentGeneratorTemplate: FC<
  AiDocumentGeneratorTemplateProps
> = async ({ template, isCategoryPage = false }) => {
  const {
    client: { docsTemplateCategories },
  } = await getRemoteConfigState();

  let initialDocsTemplates: DocsTemplate[] = [];

  if (template.relatedFeature === FeatureList.AI_DOCS) {
    initialDocsTemplates = await getDocsTemplates({
      page: 1,
      pageSize: 6,
      category:
        isCategoryPage && template.relatedFeature === FeatureList.AI_DOCS
          ? template.docsTemplatesSection.docTemplateCategoryToShow
          : undefined,
    });
  }

  const {
    heroSection,
    brandsMarqueeSection,
    offeringsSection,
    featuresSection,
    generateDocsSection,
    docsTemplatesSection,
    userBasedFeaturesSection,
    benefitsSection,
    testimonialsSection,
    integratedModelsBanner,
    faqSection,
    footerSection,
  } = template;

  return (
    <>
      {heroSection && (
        <HeroSection
          id={heroSection.id}
          title={heroSection.title}
          subtitle={heroSection.subtitle}
          bgImage={heroSection.bgImage}
          disclaimerText={heroSection.disclaimerText ?? ''}
          promptBoxPlaceholders={heroSection.promptBoxPlaceholders ?? []}
          ctaButtonText={heroSection.ctaButtonText}
          ctaButtonUrl={heroSection.ctaButtonUrl}
          isDocsFeaturePage={template.relatedFeature === FeatureList.AI_DOCS}
        />
      )}
      {brandsMarqueeSection && (
        <BrandsBanner
          id={brandsMarqueeSection.id}
          title={brandsMarqueeSection.title}
          logos={brandsMarqueeSection.logos}
          variant="imageGeneratorPage"
          logoVariant="default"
        />
      )}
      {offeringsSection && (
        <OfferingCardsSection
          id={offeringsSection.id}
          title={offeringsSection.title}
          subtitle={offeringsSection.subtitle}
          offeringCard={offeringsSection.offeringCard}
          ctaButtonText={offeringsSection.ctaButtonText}
          ctaButtonUrl={offeringsSection.ctaButtonUrl}
        />
      )}
      {featuresSection && (
        <FeaturesSection
          id={featuresSection.id}
          title={featuresSection.title}
          subtitle={featuresSection.subtitle}
          features={featuresSection.features}
        />
      )}
      {generateDocsSection && (
        <GenerateDocsSection
          id={generateDocsSection.id}
          title={generateDocsSection.title}
          subtitle={generateDocsSection.subtitle}
          features={generateDocsSection.features}
        />
      )}
      {docsTemplatesSection && (
        <DocsTemplatesSection
          {...docsTemplatesSection}
          categories={docsTemplateCategories}
          initialDocsTemplates={initialDocsTemplates}
          isCategoryPage={isCategoryPage}
        />
      )}
      {userBasedFeaturesSection && (
        <UserBasedFeaturesSection {...userBasedFeaturesSection} />
      )}
      {benefitsSection && (
        <BenefitsSection
          id={benefitsSection.id}
          title={benefitsSection.title}
          subtitle={benefitsSection.subtitle}
          benefitItems={benefitsSection.benefitItems}
          variant="aiDocumentGenerator"
        />
      )}
      {testimonialsSection && <TestimonialsSection {...testimonialsSection} />}
      {integratedModelsBanner && (
        <FeaturedModelsBanner {...integratedModelsBanner} />
      )}
      {faqSection && (
        <FAQSection
          id={faqSection.id}
          faqs={faqSection.faqs}
          subtitle={faqSection.subtitle}
          title={faqSection.title}
          variant="aiDocumentGenerator"
        />
      )}
      {footerSection && (
        <FooterSection
          title={footerSection.title ?? ''}
          subtitle={footerSection.subtitle ?? ''}
          buttonText={footerSection.buttonText}
          buttonUrl={footerSection.buttonUrl ?? ''}
          bgImageUrl={footerSection?.image?.url ?? ''}
        />
      )}
    </>
  );
};
