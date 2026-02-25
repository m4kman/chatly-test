import type { LandingPageFooter } from '@repo/types/remote-config';
import type { FC } from 'react';
import { Separator } from '@repo/ui/separator';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

import { AppDownloadLinks } from './app-download-links';
import { FooterAnimatedCTA } from './footer-animated-cta';
import { FooterBrand } from './footer-brand';
import { FooterContent } from './footer-content';
import { FooterCTA } from './footer-cta';
import { FooterMarquee } from './footer-marquee';

interface FooterProps extends LandingPageFooter {
  iosLink: string;
  androidLink: string;
}

export const Footer: FC<FooterProps> = ({
  iosLink,
  androidLink,
  data,
  marqueeKeywords,
  ctaContent,
}) => {
  return (
    <footer className="dark relative bg-primary">
      <Image
        src={getCDNUrl('images/footer/footer-bg-gradient.png')}
        alt="Footer Background Gradient"
        fill
        className="z-0 object-cover object-bottom"
      />
      <div className="relative z-10 flex flex-col gap-10 px-4 pt-12 tablet:px-8 desktop:px-16 desktop:pt-20">
        <div className="flex flex-col items-start gap-y-10 desktop-sm:flex-row">
          <div className="flex flex-col items-start gap-10">
            <FooterBrand />
            <FooterCTA {...ctaContent} />
            <AppDownloadLinks iosLink={iosLink} androidLink={androidLink} />
          </div>
          <FooterContent footerData={data} />
        </div>
        <Separator className="bg-[rgb(var(--border-secondary))]" />
        <FooterAnimatedCTA
          brandName={ctaContent.animatedCTA.brandName}
          ctaText={ctaContent.animatedCTA.ctaText}
          ctaUrl={ctaContent.animatedCTA.ctaUrl}
        />
      </div>
      {marqueeKeywords.length > 0 && (
        <FooterMarquee marqueeKeywords={marqueeKeywords} />
      )}
    </footer>
  );
};
