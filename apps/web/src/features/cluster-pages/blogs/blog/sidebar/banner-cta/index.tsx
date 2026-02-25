'use client';

import type { FC } from 'react';
import type { BannerCTA as BannerCTAType } from '@/types/strapi/blogs';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { Button } from '@repo/ui/button';

import Link from 'next/link';
import { setAnalyticsTermInSessionStorage } from '@/utils/analytic-events/cta';

export const BannerCTA: FC<BannerCTAType> = ({
  title,
  buttonText,
  buttonLink,
}) => {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 rounded-2xl bg-surface-brand px-4 py-6 shadow-[0px_10px_15px_0px_rgba(0,0,0,0.03)]">
      <p className="w-full text-center text-body-md font-semibold desktop:text-body-lg">
        {title}
      </p>
      <Link href={buttonLink}>
        <Button
          className="flex min-w-[147px] gap-2 rounded-xl px-4 py-2 text-body-md font-medium"
          variant="primary"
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
  );
};
