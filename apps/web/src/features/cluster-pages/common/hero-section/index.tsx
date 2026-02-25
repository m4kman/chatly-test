'use client';

import type { FC } from 'react';
import type { HeroSection as HeroSectionType } from '@/types/strapi/cluster-pages/cluster-page-components';

import { cn } from '@repo/ui/cn';
import { Captcha } from '@/components/captcha';
import { DropzoneProvider } from '@/contexts/dropzone-context';

import { BreadcrumbsSection } from '../breadcrumbs-section';

import { HeroChatSection } from './hero-chat-section';
import { HeroSectionHeader } from './hero-section-header';
import { useHeroSection } from './use-hero-section';

export const HeroSection: FC<HeroSectionType> = ({
  title,
  subtitle,
  presets,
  chatTitle,
  modelName,
  breadcrumbs,
  bgImage,
}) => {
  const { isLandingPageChatActive, promptPresetsRef, messages, showTurnstile } =
    useHeroSection(modelName);

  return (
    <DropzoneProvider>
      <div
        className={cn(
          'mt-(--landing-page-navbar-height-mobile) flex h-(--landing-page-content-navbar-adjusted-height-mobile) flex-col items-start justify-start overflow-hidden bg-linear-to-r from-[#E0EAF5] to-[#F5EBE0] tablet:mt-(--landing-page-navbar-height) tablet:h-(--landing-page-content-navbar-adjusted-height)',
          { 'bg-cover bg-center': bgImage }
        )}
        style={bgImage?.url ? { backgroundImage: `url("${bgImage.url}")` } : {}}
      >
        {breadcrumbs && breadcrumbs?.breadcrumbItem?.length > 0 && (
          <BreadcrumbsSection breadcrumbs={breadcrumbs.breadcrumbItem} />
        )}
        {!isLandingPageChatActive ? (
          <HeroSectionHeader
            title={title}
            subtitle={subtitle}
            presets={presets}
            ref={promptPresetsRef}
          />
        ) : (
          <HeroChatSection
            title={chatTitle ?? title}
            messages={messages}
            className={cn({
              'border border-secondary shadow-[0_4px_15px_0_rgba(0,0,0,0.03)]':
                bgImage,
            })}
          />
        )}
        {showTurnstile && <Captcha />}
      </div>
    </DropzoneProvider>
  );
};
