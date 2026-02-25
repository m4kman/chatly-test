'use client';

import type { FC } from 'react';
import type { FeaturesSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import { Progress } from '@repo/ui/progress';

import Image from 'next/image';

import { FeatureItem } from './feature-item';
import { useFeaturesList } from './use-features-list';

export const FeaturesList: FC<Pick<FeaturesSection, 'features'>> = ({
  features,
}) => {
  const {
    activeFeature,
    activeFeatureId,
    progress,
    handleFeatureClick,
    containerRef,
    registerItemRef,
  } = useFeaturesList({ features });

  return (
    <div className="relative flex w-full max-w-[1408px] flex-col-reverse items-center gap-8 desktop-sm:flex-row desktop-sm:gap-10">
      <div
        ref={containerRef}
        className="relative scrollbar-none flex h-[326px] flex-col gap-3 overflow-auto scroll-smooth tablet:h-[305px] desktop-sm:h-[326px] desktop-sm:w-1/2 desktop-sm:gap-4"
        data-lenis-prevent
      >
        {features.map((feature) => {
          const isActive = feature.id === activeFeatureId;
          return (
            <FeatureItem
              key={feature.id}
              feature={feature}
              isActive={isActive}
              handleFeatureClick={handleFeatureClick}
              registerItemRef={registerItemRef}
            />
          );
        })}
      </div>

      <div className="absolute -top-4 left-0 z-10 h-8 w-full bg-linear-to-b from-white to-transparent desktop-sm:w-1/2" />
      <div className="absolute -bottom-4 left-0 z-10 h-8 w-full bg-linear-to-t from-white to-transparent desktop-sm:w-1/2" />

      <div className="relative aspect-4/3 h-[278px] w-full max-w-[704px] overflow-hidden rounded-2xl bg-red-500 bg-surface-secondary tablet:aspect-3/1 tablet:h-[326px] desktop-sm:w-1/2">
        {activeFeature?.image && (
          <Image
            src={activeFeature.image.url}
            alt={activeFeature.title}
            fill
            className="object-cover transition-opacity duration-300"
          />
        )}

        <Progress
          value={progress}
          className="absolute inset-x-4 top-2 h-1 w-[calc(100%-32px)]"
        />
      </div>
    </div>
  );
};
