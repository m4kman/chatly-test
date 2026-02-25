import type { Metadata } from 'next';
import type { FC } from 'react';
import { clientEnv } from '@repo/env/client';
import { getRemoteConfigState } from '@repo/utils/remote-config';

import { Header } from '@/features/cluster-pages/common/header';
import { CTASection } from '@/features/landing-page/cta-section';
import { FAQSection } from '@/features/landing-page/faq-section';
import { Footer } from '@/features/landing-page/footer';
import { HeroSection } from '@/features/landing-page/hero-section';
import { ModelsSection } from '@/features/landing-page/models-section';
import { SubscriptionSection } from '@/features/landing-page/subscription-section';
import { ToolsSection } from '@/features/landing-page/tools-section';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `${clientEnv.NEXT_PUBLIC_BRAND_NAME} AI Assistant | Multi-Model AI Chat, Image Generation & Search`,
  description: `${clientEnv.NEXT_PUBLIC_BRAND_NAME} is your all-in-one AI assistant combining multiple top AI models with advanced AI Chat, AI Search, and Image Generation capabilities in one seamless platform.`,
};

const Home: FC = async () => {
  const {
    client: {
      landingPageModels,
      landingPageAssets,
      mobileAppDownload,
      landingPageFooter,
    },
  } = await getRemoteConfigState();
  const { hero: heroImg, footer: footerImg } = landingPageAssets;

  return (
    <>
      <Header />
      <main>
        <HeroSection heroImg={heroImg} />
        <div className="mx-auto mb-16 flex flex-col gap-[124px] px-4 pt-[124px] tablet:gap-[144px] tablet:px-8 laptop:px-[82px] desktop:max-w-(--breakpoint-desktop) desktop:px-[164px]">
          <ModelsSection models={landingPageModels} />
          <ToolsSection />

          <SubscriptionSection />
          <FAQSection />
          <CTASection footerImg={footerImg} />
        </div>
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
