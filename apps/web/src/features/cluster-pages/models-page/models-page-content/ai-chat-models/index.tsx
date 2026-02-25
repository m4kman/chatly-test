import type { FC } from 'react';

import type { AiModelsPageResult } from '../../models-page.types';
import { AnimatedFooter } from '@/features/cluster-pages/common/animated-footer';
import { BenefitsSection } from '@/features/cluster-pages/common/benefits-section';
import { BrandsBanner } from '@/features/cluster-pages/common/brands-banner';
import { FAQSection } from '@/features/cluster-pages/common/faq-section';
import { FeaturesSection } from '@/features/cluster-pages/common/features-section';
import { GridCTA } from '@/features/cluster-pages/common/grid-cta';

import { HeroSection } from '@/features/cluster-pages/common/hero-section';

interface AIChatModelsContentProps {
  extractedSections: AiModelsPageResult['extractedSections'];
  clusterPagesFooterBg: string;
}

export const AIChatModelsContent: FC<AIChatModelsContentProps> = ({
  extractedSections,
  clusterPagesFooterBg,
}) => {
  const {
    heroSection,
    brandsMarqueeSection,
    gridSection,
    featuresSection,
    benefitsSection,
    faqSection,
    footerSection,
  } = extractedSections;
  return (
    <>
      <HeroSection
        id={heroSection.id}
        title={heroSection.title}
        subtitle={heroSection.subtitle}
        presets={heroSection.presets}
        chatTitle={heroSection.chatTitle}
        modelName={heroSection.modelName}
        breadcrumbs={heroSection.breadcrumbs}
        bgImage={heroSection.bgImage}
      />
      <BrandsBanner
        id={brandsMarqueeSection.id}
        title={brandsMarqueeSection.title}
        logos={brandsMarqueeSection.logos}
      />
      <FeaturesSection
        id={featuresSection.id}
        features={featuresSection.features}
        subtitle={featuresSection.subtitle}
        title={featuresSection.title}
        shouldShowBgColor
      />
      <GridCTA
        id={gridSection.id}
        gridItems={gridSection.gridItems}
        isBgTransparent
      />
      <BenefitsSection
        id={benefitsSection.id}
        benefitItems={benefitsSection.benefitItems}
        subtitle={benefitsSection.subtitle}
        title={benefitsSection.title}
        variant="aiModels"
      />
      <FAQSection
        id={faqSection.id}
        faqs={faqSection.faqs}
        subtitle={faqSection.subtitle}
        title={faqSection.title}
      />
      <AnimatedFooter
        id={footerSection.id}
        image={footerSection.image}
        buttonText={footerSection.buttonText}
        video={footerSection.video}
        footerBgVideo={clusterPagesFooterBg}
      />
    </>
  );
};
