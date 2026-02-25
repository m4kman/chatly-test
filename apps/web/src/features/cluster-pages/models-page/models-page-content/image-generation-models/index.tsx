import type { FC } from 'react';

import type { IgModelsPageResult } from '../../models-page.types';
import { BenefitsSection as BenchmarksSection } from '@/features/cluster-pages/common/benefits-section';
import { FAQSection } from '@/features/cluster-pages/common/faq-section';
import { GradientFooterSection } from '@/features/cluster-pages/common/gradient-footer-section';
import { ZFoldSection } from '@/features/cluster-pages/common/z-fold-section';
import { TestimonialsSection } from '@/features/cluster-pages/landing-page/testimonials-section';

import { FeaturesBentoGrid } from '@/features/cluster-pages/models-landing-page/features-bento-grid';

import { CapabilitiesSection } from './capabilities-section';
import { HeroSection } from './hero-section';
import { UsecasesSection } from './usecases-section';

interface ImageGenerationModelsContentProps {
  extractedSections: IgModelsPageResult['extractedSections'];
}

export const ImageGenerationModelsContent: FC<
  ImageGenerationModelsContentProps
> = ({ extractedSections }) => {
  const {
    heroSection,
    brandsMarqueeSection,
    useCaseSection,
    zFoldSection,
    modelBenchmarksSection,
    modelCapabilitiesSection,
    featuresSection,
    testimonialsSection,
    faqSection,
    footerSection,
  } = extractedSections;

  return (
    <>
      <HeroSection {...heroSection} brandsMarquee={brandsMarqueeSection} />
      <UsecasesSection {...useCaseSection} />
      <ZFoldSection
        title={zFoldSection.title}
        subtitle={zFoldSection.subtitle}
        items={zFoldSection.features}
        variant="igModels"
      />
      <CapabilitiesSection {...modelCapabilitiesSection} />
      <BenchmarksSection
        id={modelBenchmarksSection.id}
        benefitItems={modelBenchmarksSection.benefitItems}
        subtitle={modelBenchmarksSection.subtitle}
        title={modelBenchmarksSection.title}
        variant="igModels"
      />
      <FeaturesBentoGrid
        id={featuresSection.id}
        title={featuresSection.title}
        subtitle={featuresSection.subtitle}
        features={featuresSection.features}
      />
      <TestimonialsSection {...testimonialsSection} variant="igModels" />
      <FAQSection {...faqSection} variant="igModels" />
      <GradientFooterSection
        title={footerSection.title ?? ''}
        subtitle={footerSection.subtitle ?? ''}
        buttonText={footerSection.buttonText}
      />
    </>
  );
};
