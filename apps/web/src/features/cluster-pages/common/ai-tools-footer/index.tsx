'use client';

import type { FC } from 'react';
import type { AiToolsFooterSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { Button } from '@repo/ui/button';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

import Link from 'next/link';
import { setAnalyticsTermInSessionStorage } from '@/utils/analytic-events/cta';

export const AiToolsFooter: FC<AiToolsFooterSection> = ({
  image,
  buttonText,
  title,
}) => {
  return (
    <div
      className="h-full w-screen bg-cover bg-center px-4 py-20 tablet:px-10 desktop-sm:px-16 desktop:px-32"
      style={{
        backgroundImage: `url(${getCDNUrl(
          'images/ai-tools/footer-banner.png'
        )})`,
      }}
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-center justify-between gap-40 laptop:flex-row laptop:gap-20">
        <div className="flex max-w-[512px] flex-col items-center gap-8 laptop:items-start">
          <h2 className="text-center text-heading-xl font-semibold text-primary tablet:text-display-sm laptop:text-start">
            {title}
          </h2>
          <Link href={ABSOLUTE_ROUTES.ROOT} prefetch>
            <Button
              variant="primary"
              size="xl"
              className="rounded-2xl px-5 py-[14px] text-heading-xs font-medium"
              onClick={() => {
                setAnalyticsTermInSessionStorage(
                  ANALYTICS_SESSION_STORAGE_KEYS.SIGN_UP_CTA,
                  buttonText
                );
              }}
            >
              {buttonText}
            </Button>
          </Link>
        </div>
        <div className="relative h-[281px] w-full shrink-0 tablet:h-[360px] laptop:max-w-[480px] desktop-sm:max-w-[600px]">
          <Image
            src={image.url}
            alt={image.alternativeText ?? ''}
            fill
            className="rounded-xl object-contain"
            sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 480px"
            priority
          />
        </div>
      </div>
    </div>
  );
};
