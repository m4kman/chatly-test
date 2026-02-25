'use client';

import type { FC } from 'react';
import type { FeaturesSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import Image from 'next/image';

import { useUserBasedFeaturesSectionList } from './use-user-based-features-section-list';
import { UserBasedFeaturesAccordion } from './user-based-features-accordion';

interface UserBasedFeaturesSectionListProps {
  features: FeaturesSection['features'];
}

export const UserBasedFeaturesSectionList: FC<
  UserBasedFeaturesSectionListProps
> = ({ features }) => {
  const {
    sectionRef,
    selectedIndex,
    accordionItemProgress,
    handleAccordionChange,
  } = useUserBasedFeaturesSectionList(features.length);

  return (
    <div
      ref={sectionRef}
      className="flex w-full flex-col-reverse gap-6 tablet:gap-10 desktop-sm:flex-row xl:gap-32"
    >
      <UserBasedFeaturesAccordion
        features={features}
        selectedIndex={selectedIndex}
        accordionItemProgress={accordionItemProgress}
        onAccordionChange={handleAccordionChange}
      />
      <div className="relative aspect-video size-full desktop-sm:w-186.25 desktop-sm:max-w-220">
        <Image
          src={features[selectedIndex].image.url}
          alt={features[selectedIndex].title}
          fill
          className="rounded-2xl object-cover"
        />
      </div>
    </div>
  );
};
