import type { Metadata } from 'next';
import type { AiToolTemplateProps } from '@/types/ai-tool-templates';
import { COMMON_METADATA } from '@repo/constants/metadata';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { extractRequiredFields } from '@repo/utils/object';
import { getRemoteConfigState } from '@repo/utils/remote-config';

import { notFound } from 'next/navigation';
import { AI_TOOLS_SECTIONS, SEO_PAGE_TEMPLATES } from '@/constants/seo-pages';
import { ChatTemplate } from '@/features/cluster-pages/common/ai-tools';
import { AiToolsFeatureSection } from '@/features/cluster-pages/common/ai-tools-feature-section';
import { AiToolsFooter } from '@/features/cluster-pages/common/ai-tools-footer';
import { BrandsBanner } from '@/features/cluster-pages/common/brands-banner';
import { FAQSection } from '@/features/cluster-pages/common/faq-section';
import { Header } from '@/features/cluster-pages/common/header';
import { InfoSection } from '@/features/cluster-pages/common/info-section';
import { OtherToolsInfoSection } from '@/features/cluster-pages/common/other-tools-info-section';
import { SolutionsCarouselSection } from '@/features/cluster-pages/common/solutions-carousel-section';
import { TestimonialsSection } from '@/features/cluster-pages/landing-page/testimonials-section';
import { Footer } from '@/features/landing-page/footer';
import {
  getClusterPageBySlugAndTemplate,
  getDefaultTemplate,
} from '@/services/strapi-services/cluster-pages-service';

interface MetadataParams {
  params: Promise<{ slug: string }>;
}

export const generateMetadata = async (
  props: MetadataParams
): Promise<Metadata> => {
  const params = await props.params;
  const { metaTitle, metaDescription, canonicalUrl } =
    await getClusterPageBySlugAndTemplate(
      params.slug,
      SEO_PAGE_TEMPLATES.AI_TOOLS
    );
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
  return {
    title: metaTitle || COMMON_METADATA.title,
    description: metaDescription || COMMON_METADATA.description,
    alternates: {
      canonical:
        canonicalUrl ?? `${baseUrl}${ABSOLUTE_ROUTES.AI_TOOLS}/${params.slug}`,
    },
  };
};

const Home = async (props: MetadataParams) => {
  const { params: paramsPromise } = props;
  const params = await paramsPromise;
  const {
    client: { mobileAppDownload, landingPageFooter },
  } = await getRemoteConfigState();
  const { template: dynamicTemplates, ...dynamicTemplateProps } =
    await getClusterPageBySlugAndTemplate(
      params.slug,
      SEO_PAGE_TEMPLATES.AI_TOOLS
    );

  const dynamicHeroSection = dynamicTemplates.find((template) =>
    template.__component.includes(dynamicTemplateProps.toolType)
  );

  const dynamicContentSection = dynamicTemplates.find((template) =>
    template.__component.includes(dynamicTemplateProps.templateName)
  );

  const [dynamicTemplateSections, isDynamicPropertyMissing] =
    dynamicContentSection
      ? extractRequiredFields(dynamicContentSection, AI_TOOLS_SECTIONS)
      : [null, false];

  const { defaultTemplate, defaultTool } = await getDefaultTemplate(
    SEO_PAGE_TEMPLATES.AI_TOOLS,
    dynamicTemplateProps.toolType
  );

  const [staticTemplateSections, isStaticPropertyMissing] = defaultTemplate
    ? extractRequiredFields(defaultTemplate.template[0], AI_TOOLS_SECTIONS)
    : [null, false];

  const staticTemplateProps = defaultTool.template[0];

  if (isDynamicPropertyMissing && isStaticPropertyMissing) {
    return notFound();
  }

  const {
    brandsMarqueeSection,
    solutionsSection,
    testimonialsSection,
    faqSection,
    infoSection,
    otherToolsInfoSection,
    featuresSection,
    footerSection,
  } = {
    brandsMarqueeSection:
      dynamicTemplateSections?.brandsMarqueeSection ??
      staticTemplateSections?.brandsMarqueeSection,
    solutionsSection:
      dynamicTemplateSections?.solutionsSection ??
      staticTemplateSections?.solutionsSection,
    testimonialsSection:
      dynamicTemplateSections?.testimonialsSection ??
      staticTemplateSections?.testimonialsSection,
    faqSection:
      dynamicTemplateSections?.faqSection ?? staticTemplateSections?.faqSection,
    infoSection:
      dynamicTemplateSections?.infoSection ??
      staticTemplateSections?.infoSection,
    otherToolsInfoSection:
      dynamicTemplateSections?.otherToolsInfoSection ??
      staticTemplateSections?.otherToolsInfoSection,
    featuresSection:
      dynamicTemplateSections?.featuresSection ??
      staticTemplateSections?.featuresSection,
    footerSection:
      dynamicTemplateSections?.footerSection ??
      staticTemplateSections?.footerSection,
  };

  return (
    <>
      <Header />
      <main>
        <ChatTemplate
          componentName={dynamicHeroSection?.__component ?? ''}
          dynamicTemplateProps={dynamicHeroSection as AiToolTemplateProps}
          staticTemplateProps={staticTemplateProps}
        />

        {brandsMarqueeSection && (
          <BrandsBanner
            id={brandsMarqueeSection.id}
            title={brandsMarqueeSection.title}
            logos={brandsMarqueeSection.logos}
          />
        )}
        {solutionsSection && (
          <SolutionsCarouselSection
            id={solutionsSection.id}
            buttonText={solutionsSection.buttonText}
            solutions={solutionsSection.solutions}
            isAiToolsPage
          />
        )}
        {featuresSection && (
          <AiToolsFeatureSection features={featuresSection} />
        )}
        {infoSection && (
          <InfoSection
            title={infoSection.title}
            description={infoSection.description}
          />
        )}
        {testimonialsSection && (
          <TestimonialsSection
            id={testimonialsSection.id}
            testimonials={testimonialsSection.testimonials}
            subtitle={testimonialsSection.subtitle}
            title={testimonialsSection.title}
            variant="aiTools"
          />
        )}
        {otherToolsInfoSection && (
          <OtherToolsInfoSection
            title={otherToolsInfoSection.title}
            items={otherToolsInfoSection.items ?? []}
          />
        )}
        {faqSection && (
          <FAQSection
            id={faqSection.id}
            faqs={faqSection.faqs}
            subtitle={faqSection.subtitle}
            title={faqSection.title}
            variant="aiTools"
          />
        )}
        {footerSection && (
          <AiToolsFooter
            id={footerSection.id}
            title={footerSection.title}
            buttonText={footerSection.buttonText}
            image={footerSection.image}
          />
        )}
      </main>
      <Footer
        iosLink={mobileAppDownload.iosLink}
        androidLink={mobileAppDownload.androidLink}
        data={landingPageFooter.data}
        marqueeKeywords={landingPageFooter.marqueeKeywords}
        ctaContent={landingPageFooter.ctaContent}
      />
    </>
  );
};

export default Home;
