import type { LandingPageFooterCtaContent } from '@repo/types/remote-config';
import type { FC } from 'react';
import { Button } from '@repo/ui/button';
import Link from 'next/link';

export const FooterCTA: FC<LandingPageFooterCtaContent> = ({
  ctaLabel,
  ctaButtonText,
  ctaButtonUrl,
}) => {
  return (
    <div className="flex max-w-[350px] flex-col items-start gap-4">
      <p className="text-heading-sm font-medium text-primary">{ctaLabel}</p>
      <Button size="lg" variant="primary" shape="pill" asChild>
        <Link href={ctaButtonUrl}>{ctaButtonText}</Link>
      </Button>
    </div>
  );
};
