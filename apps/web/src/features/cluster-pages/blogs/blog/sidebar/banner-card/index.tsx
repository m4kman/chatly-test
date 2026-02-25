'use client';

import type { FC } from 'react';
import type { BannerCard as BannerCardType } from '@/types/strapi/blogs';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import Image from 'next/image';

import Link from 'next/link';
import { setAnalyticsTermInSessionStorage } from '@/utils/analytic-events/cta';

export const BannerCard: FC<BannerCardType> = ({
  title,
  description,
  image,
  link,
}) => {
  return (
    <Link
      href={link}
      className="flex w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-primary bg-surface shadow-[0px_10px_20px_0px_rgba(0,0,0,0.03)] transition-shadow duration-300 hover:shadow-[0px_10px_20px_0px_rgba(0,0,0,0.08)]"
      onClick={() => {
        setAnalyticsTermInSessionStorage(
          ANALYTICS_SESSION_STORAGE_KEYS.SIGN_UP_CTA,
          title
        );
      }}
    >
      <div className="relative h-[213px] w-full shrink-0">
        <Image src={image.url} alt={title} fill className="object-cover" />
      </div>
      <div className="flex w-full flex-col items-center justify-center gap-1.5 px-6 py-4 desktop:p-4 desktop:pb-6">
        <p className="w-full text-left text-heading-xs font-semibold">
          {title}
        </p>
        <p className="w-full text-left text-body-sm text-secondary">
          {description}
        </p>
      </div>
    </Link>
  );
};
