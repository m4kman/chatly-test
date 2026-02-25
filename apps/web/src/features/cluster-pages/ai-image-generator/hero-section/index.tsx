'use client';

import type { FC } from 'react';

import { DropzoneProvider } from '@/contexts/dropzone-context';
import { ImageGenPresets } from '@/layouts/image-generation-layout/image-gen-presets';
import { ImageGenPromptBox } from '@/layouts/image-generation-layout/image-gen-prompt-box';

interface HeroSectionProps {
  title: string;
  subtitle: string;
}

export const HeroSection: FC<HeroSectionProps> = ({ title, subtitle }) => {
  return (
    <DropzoneProvider>
      <div className="mt-(--landing-page-navbar-height-mobile) flex flex-col items-center gap-7 px-4 py-8 tablet:mt-(--landing-page-navbar-height) tablet:gap-10 tablet:p-12 desktop-sm:gap-16 desktop-sm:px-36 desktop-sm:py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
          <h1 className="text-heading-md font-semibold text-primary tablet:text-heading-2xl desktop-sm:text-display-sm">
            {title}
          </h1>
          <p className="text-body-sm text-secondary tablet:text-body-md desktop-sm:text-body-lg">
            {subtitle}
          </p>
        </div>
        <div className="flex w-full flex-col items-center justify-center gap-1 overflow-hidden tablet:max-w-[704px] desktop-sm:max-w-[976px]">
          <ImageGenPromptBox isLandingPage />
          <div className="w-screen tablet:w-full">
            <ImageGenPresets />
          </div>
        </div>
      </div>
    </DropzoneProvider>
  );
};
