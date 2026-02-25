import type { Metadata } from 'next';
import type { FC } from 'react';
import { COMMON_METADATA } from '@repo/constants/metadata';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { extractRequiredFields } from '@repo/utils/object';
import { getRemoteConfigState } from '@repo/utils/remote-config';
import { notFound } from 'next/navigation';

import {
  MODEL_PAGE_SECTIONS,
  SEO_PAGE_TEMPLATES,
  SEO_PAGES_WITHOUT_SLUG,
} from '@/constants/seo-pages';
import { GradientFooterSection } from '@/features/cluster-pages/common/gradient-footer-section';
import { Header } from '@/features/cluster-pages/common/header';
import { FeaturesBentoGrid } from '@/features/cluster-pages/models-landing-page/features-bento-grid';
import { HeroSection } from '@/features/cluster-pages/models-landing-page/hero-section';
import { OverviewSection } from '@/features/cluster-pages/models-landing-page/overview-section';
import { UsecasesCarouselSection } from '@/features/cluster-pages/models-landing-page/usecases-carousel-section';
import { UsecasesSection } from '@/features/cluster-pages/models-landing-page/usecases-section';
import { Footer } from '@/features/landing-page/footer';
import { getClusterPageBySlugAndTemplate } from '@/services/strapi-services/cluster-pages-service';

export const dynamic = 'force-dynamic';

export const generateMetadata = async (): Promise<Metadata> => {
  const { metaTitle, metaDescription } = await getClusterPageBySlugAndTemplate(
    SEO_PAGES_WITHOUT_SLUG.MODELS_PAGE,
    SEO_PAGE_TEMPLATES.MODELS_PAGE
  );
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
  return {
    title: metaTitle || COMMON_METADATA.title,
    description: metaDescription || COMMON_METADATA.description,
    alternates: {
      canonical: `${baseUrl}${ABSOLUTE_ROUTES.AI_MODELS}`,
    },
  };
};

const Home: FC = async () => {
  const {
    client: { mobileAppDownload, landingPageFooter },
  } = await getRemoteConfigState();

  const { template } = await getClusterPageBySlugAndTemplate(
    SEO_PAGES_WITHOUT_SLUG.MODELS_PAGE,
    SEO_PAGE_TEMPLATES.MODELS_PAGE
  );

  const [
    {
      heroSection,
      overviewSection,
      usecaseSection,
      footerSection,
      featuresSection,
      usecasesCarouselSection,
    },
    isPropertyMissing,
  ] = extractRequiredFields(template[0], MODEL_PAGE_SECTIONS);

  if (isPropertyMissing) {
    return notFound();
  }

  return (
    <>
      <Header />
      <main>
        <HeroSection {...heroSection} />
        <OverviewSection {...overviewSection} />
        <UsecasesSection
          id={usecaseSection.id}
          title={usecaseSection.title}
          subtitle={usecaseSection.subtitle}
          usecaseTabs={usecaseSection.usecaseTabs}
          usecases={usecaseSection.usecases}
          shouldUseImages={usecaseSection.shouldUseImages}
        />
        <UsecasesCarouselSection
          title={usecasesCarouselSection.title}
          subtitle={usecasesCarouselSection.subtitle}
          usecases={usecasesCarouselSection.usecases}
          shouldUseImages={usecasesCarouselSection.shouldUseImages}
        />
        <FeaturesBentoGrid
          id={featuresSection.id}
          title={featuresSection.title}
          subtitle={featuresSection.subtitle}
          features={featuresSection.features}
        />
        <GradientFooterSection
          title={footerSection.title ?? ''}
          subtitle={footerSection.subtitle ?? ''}
          buttonText={footerSection.buttonText}
        />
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
