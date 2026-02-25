'use client';

import type { FC } from 'react';
import type { Blog } from '@/types/strapi/blogs';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { Button } from '@repo/ui/button';
import Image from 'next/image';

import Link from 'next/link';
import { setAnalyticsTermInSessionStorage } from '@/utils/analytic-events/cta';

export const HeroSection: FC<Blog> = ({
  title,
  category,
  createdAt,
  authorImage,
  authorName,
  heroSectionCTA,
  isNews,
}) => {
  return (
    <div className="mt-(--landing-page-navbar-height-mobile) flex flex-col items-center justify-start gap-8 overflow-hidden bg-linear-to-r from-[#AFD3FF] to-[#FFEAD5]/89 px-5 py-16 tablet:mt-(--landing-page-navbar-height) laptop:gap-16 laptop:p-16 desktop:px-32 desktop:py-16">
      <div className="flex w-full max-w-[1497px] flex-col items-center justify-center overflow-hidden rounded-[20px]">
        <div className="flex w-full flex-col items-center justify-center gap-4 bg-surface pt-[50px] pb-6 tablet:pb-8 laptop:gap-6">
          <p className="text-body-md font-medium text-brand">
            {isNews ? 'News' : 'Blog'} <span className="text-secondary">/</span>{' '}
            {category}
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-6 tablet:max-w-[640px]">
            <p className="w-full text-center text-heading-xs font-semibold tablet:text-heading-2xl">
              {title}
            </p>
            <div className="flex items-center justify-center gap-6">
              <div className="flex items-center justify-center gap-2">
                <div className="relative size-6 shrink-0 overflow-hidden rounded-full">
                  <Image
                    fill
                    src={authorImage.url}
                    alt={authorName}
                    className="object-cover"
                  />
                </div>
                <p className="text-label-xs laptop:text-label-sm">
                  Written by <span className="font-semibold">{authorName}</span>
                </p>
              </div>
              <p className="text-label-xs font-normal text-secondary tablet:font-medium laptop:text-label-sm">
                {new Date(createdAt).toDateString()}
              </p>
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col items-center justify-between gap-4 bg-[#65ABFF]/21 px-8 py-6 tablet:flex-row">
          <p className="text-center text-body-sm font-medium text-wrap tablet:text-left laptop:text-body-md">
            {heroSectionCTA.title}
          </p>
          <Link href={heroSectionCTA.buttonLink}>
            <Button
              className="flex min-w-[147px] gap-2 rounded-xl px-4 py-2 text-body-md font-medium"
              variant="primary"
              onClick={() => {
                setAnalyticsTermInSessionStorage(
                  ANALYTICS_SESSION_STORAGE_KEYS.SIGN_UP_CTA,
                  heroSectionCTA.buttonText
                );
              }}
            >
              {heroSectionCTA.buttonText}
              <ArrowUpRightIcon className="size-[18px]" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
