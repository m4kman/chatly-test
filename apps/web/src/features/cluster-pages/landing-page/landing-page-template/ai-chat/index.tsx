import type { User } from '@repo/types/user';
import type { AiChat } from '@/types/strapi/cluster-pages/ai-chat';

import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { extractRequiredFields } from '@repo/utils/object';
import { cookies } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { AI_CHAT_SECTIONS } from '@/constants/seo-pages';
import { MarketingCardsSection } from '@/features/cluster-pages/ai-chat/marketing-cards-section';
import { OfferingCardsSection } from '@/features/cluster-pages/ai-chat/offering-cards-section';
import { AnimatedFooter } from '@/features/cluster-pages/common/animated-footer';
import { BrandsBanner } from '@/features/cluster-pages/common/brands-banner';
import { FAQSection } from '@/features/cluster-pages/common/faq-section';
import { FeaturesSection } from '@/features/cluster-pages/common/features-section';
import { HeroSection } from '@/features/cluster-pages/common/hero-section';
import { SolutionsCarouselSection } from '@/features/cluster-pages/common/solutions-carousel-section';
import { ModelCardsSection } from '@/features/cluster-pages/landing-page/model-cards-section';
import { PromptsMarqueeSection } from '@/features/cluster-pages/landing-page/prompts-marquee-section';
import { TestimonialsSection } from '@/features/cluster-pages/landing-page/testimonials-section';
import { getMe } from '@/services/auth-services/user';
import { getAiChatTemplatePages } from '@/services/strapi-services/cluster-pages-service';

interface AiChatTemplateProps {
  slug: string;
  template: AiChat;
  animatedFooterBgVideoUrl: string;
}

export const AiChatTemplate = async ({
  slug,
  template,
  animatedFooterBgVideoUrl,
}: AiChatTemplateProps) => {
  const bearerToken =
    (await cookies()).get(COOKIE_KEYS.IMPERSONATE_USER_TOKEN)?.value ??
    (await cookies()).get(COOKIE_KEYS.TOKEN)?.value ??
    '';
  let user: User | null = null;
  try {
    user = await getMe({
      Authorization: `Bearer ${bearerToken}`,
    });
  } catch {
    // ignore invalid token and continue rendering the landing page
  }

  if (user) {
    return redirect(ABSOLUTE_ROUTES.ROOT);
  }

  const aiChatTemplatePages = await getAiChatTemplatePages();

  const isTemplateValid = aiChatTemplatePages.includes(slug);

  if (!isTemplateValid) {
    return notFound();
  }

  const [
    {
      heroSection,
      brandsMarqueeSection,
      marketingCardsSection,
      solutionsSection,
      offeringCardsSection,
      promptsSection,
      modelCardsSection,
      featuresSection,
      testimonialsSection,
      faqSection,
      footerSection,
    },
    isPropertyMissing,
  ] = extractRequiredFields(template, AI_CHAT_SECTIONS);

  if (isPropertyMissing) {
    return notFound();
  }

  return (
    <>
      <HeroSection
        id={heroSection.id}
        title={heroSection.title}
        subtitle={heroSection.subtitle}
        presets={heroSection.presets}
        chatTitle={heroSection.chatTitle}
        modelName={heroSection.modelName}
      />
      <BrandsBanner
        id={brandsMarqueeSection.id}
        title={brandsMarqueeSection.title}
        logos={brandsMarqueeSection.logos}
      />
      <MarketingCardsSection
        id={marketingCardsSection.id}
        title={marketingCardsSection.title}
        subtitle={marketingCardsSection.subtitle}
        marketingCard={marketingCardsSection.marketingCard}
      />
      <SolutionsCarouselSection
        id={solutionsSection.id}
        buttonText={solutionsSection.buttonText}
        solutions={solutionsSection.solutions}
      />
      <OfferingCardsSection
        id={offeringCardsSection.id}
        title={offeringCardsSection.title}
        subtitle={offeringCardsSection.subtitle}
        offeringCard={offeringCardsSection.offeringCard}
      />
      <PromptsMarqueeSection
        id={promptsSection.id}
        title={promptsSection.title}
        subtitle={promptsSection.subtitle}
        promptsMarquees={promptsSection.promptsMarquees}
      />
      <ModelCardsSection
        id={modelCardsSection.id}
        modelCards={modelCardsSection.modelCards}
        subtitle={modelCardsSection.subtitle}
        title={modelCardsSection.title}
      />
      <FeaturesSection
        id={featuresSection.id}
        features={featuresSection.features}
        subtitle={featuresSection.subtitle}
        title={featuresSection.title}
      />
      <TestimonialsSection
        id={testimonialsSection.id}
        testimonials={testimonialsSection.testimonials}
        subtitle={testimonialsSection.subtitle}
        title={testimonialsSection.title}
      />
      <FAQSection
        id={faqSection.id}
        faqs={faqSection.faqs}
        subtitle={faqSection.subtitle}
        title={faqSection.title}
      />
      <AnimatedFooter
        id={footerSection.id}
        buttonText={footerSection.buttonText}
        video={footerSection.video}
        footerBgVideo={animatedFooterBgVideoUrl}
      />
    </>
  );
};
