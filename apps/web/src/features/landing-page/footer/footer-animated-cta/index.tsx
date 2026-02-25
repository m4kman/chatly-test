'use client';

import type { FC } from 'react';
import { ArrowRight } from '@repo/icons/arrow-right';
import { cn } from '@repo/ui/cn';
import Link from 'next/link';

import { useFooterAnimatedCTA } from './use-footer-animated-cta';

interface FooterAnimatedCTAProps {
  brandName: string;
  ctaText: string;
  ctaUrl: string;
}

export const FooterAnimatedCTA: FC<FooterAnimatedCTAProps> = ({
  brandName,
  ctaText,
  ctaUrl,
}) => {
  const {
    isHovered,
    isAnimatingOut,
    handleMouseEnter,
    handleMouseLeave,
    handleAnimationEnd,
  } = useFooterAnimatedCTA();

  return (
    <div className="overflow-hidden">
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onAnimationEnd={handleAnimationEnd}
        className={cn(
          'relative w-fit text-[64px] leading-normal font-bold text-primary select-none tablet:text-[160px] desktop-sm:cursor-pointer',
          {
            'desktop-sm:animate-roll-up': isHovered,
            'desktop-sm:animate-roll-out': isAnimatingOut,
          }
        )}
      >
        <span>{brandName}</span>
        <Link
          href={ctaUrl}
          prefetch
          className="absolute start-0 top-full hidden items-center gap-8 text-nowrap desktop-sm:flex"
        >
          {ctaText}
          <ArrowRight className="relative top-[0.08em] size-[200px]" />
        </Link>
        <span className="absolute start-0 top-[200%] hidden desktop-sm:block">
          {brandName}
        </span>
      </div>
    </div>
  );
};
