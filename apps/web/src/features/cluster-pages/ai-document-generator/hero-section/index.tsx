'use client';

import type { FC } from 'react';
import type { HeroSection as HeroSectionType } from '@/types/strapi/cluster-pages/cluster-page-components';

import { cn } from '@repo/ui/cn';
import Link from 'next/link';
import { DropzoneProvider } from '@/contexts/dropzone-context';
import { useDynamicPromptBoxPlaceholder } from '@/hooks/use-dynamic-prompt-box-placeholder';

import { DocsPromptBox } from '@/layouts/ai-docs-layout/docs-prompt-box';
import { DynamicHeightButton } from '../../common/dynamic-height-button';

interface HeroSectionProps extends HeroSectionType {
  isDocsFeaturePage: boolean;
}

export const HeroSection: FC<HeroSectionProps> = ({
  title,
  subtitle,
  bgImage,
  disclaimerText,
  promptBoxPlaceholders,
  ctaButtonText,
  ctaButtonUrl,
  isDocsFeaturePage,
}) => {
  const dynamicPlaceholder = useDynamicPromptBoxPlaceholder({
    promptBoxPlaceholders: promptBoxPlaceholders ?? [],
  });

  return (
    <DropzoneProvider>
      <div
        className={cn(
          'mt-(--landing-page-navbar-height-mobile) flex h-(--landing-page-content-navbar-adjusted-height-mobile) flex-col items-center justify-center gap-8 overflow-hidden p-20 px-4 py-12 tablet:mt-(--landing-page-navbar-height) tablet:h-(--landing-page-content-navbar-adjusted-height) tablet:gap-10 tablet:px-8 tablet:py-[72px] desktop-sm:h-[866px]',
          { 'bg-cover bg-center': bgImage }
        )}
        style={bgImage?.url ? { backgroundImage: `url("${bgImage.url}")` } : {}}
      >
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
          <h1 className="text-heading-lg font-semibold text-primary tablet:text-heading-2xl desktop-sm:text-display-sm">
            {title}
          </h1>
          <p className="text-body-sm text-secondary tablet:text-body-lg desktop-sm:text-heading-xs">
            {subtitle}
          </p>
        </div>
        {isDocsFeaturePage && (
          <div className="flex w-full max-w-[832px] flex-col items-center justify-center gap-2 tablet:px-4 tablet:py-3">
            <DocsPromptBox dynamicPlaceholder={dynamicPlaceholder} />
            {disclaimerText && (
              <span className="hidden text-label-xs text-secondary tablet:block tablet:text-label-sm">
                {disclaimerText}
              </span>
            )}
          </div>
        )}

        {ctaButtonText && ctaButtonUrl && (
          <DynamicHeightButton
            normalSize="xl"
            shape="pill"
            variant="primary"
            mobileScreenSize="md"
          >
            <Link href={ctaButtonUrl}>{ctaButtonText}</Link>
          </DynamicHeightButton>
        )}
      </div>
    </DropzoneProvider>
  );
};
