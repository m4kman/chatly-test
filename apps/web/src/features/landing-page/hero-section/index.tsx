import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { clientEnv } from '@repo/env/client';
import { Button } from '@repo/ui/button';
import Link from 'next/link';

import { HeroImage } from './hero-image';

interface HeroSectionProps {
  heroImg: string;
}

export const HeroSection: FC<HeroSectionProps> = ({ heroImg }) => (
  <div className="mt-[76px] flex flex-col items-center gap-16 pt-16 tablet:mt-[124px] tablet:gap-36">
    <div className="flex flex-col items-center gap-8 px-4 tablet:px-8">
      <div className="flex flex-col items-center gap-3 laptop:max-w-[880px]">
        <p className="text-body-sm font-medium text-tertiary tablet:text-body-lg laptop:text-heading-xs">
          Your Multi-Model AI Agent Workspace
        </p>
        <h1 className="text-center text-heading-lg font-bold text-primary tablet:text-heading-xl laptop:text-display-sm">
          Unified Access to the World&apos;s Best AI Models
        </h1>
        <p className="text-center text-body-sm text-wrap text-tertiary tablet:text-body-lg laptop:text-heading-xs">
          {clientEnv.NEXT_PUBLIC_BRAND_NAME} brings every leading AI model into
          one unified AI agent, giving you faster AI Chat responses, smarter AI
          search, AI image generation and seamless creation across tasks.
        </p>
      </div>
      <Button variant="primary" size="xl" asChild>
        <Link href={ABSOLUTE_ROUTES.ROOT} prefetch>
          Try Chatly Now
        </Link>
      </Button>
      <div className="flex h-[218px] w-[328px] max-w-[1000px] items-center justify-center tablet:h-[462px] tablet:w-[696px] laptop:h-[571px] laptop:w-[860px] desktop:h-[664px]">
        <HeroImage heroImg={heroImg} />
      </div>
    </div>
  </div>
);
