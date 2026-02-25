import type { FC } from 'react';
import type { FeaturesSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { Accordion } from '@repo/ui/accordion';

import { UserBasedFeaturesAccordionItem } from './user-based-features-accordion-item';

interface UserBasedFeaturesAccordionProps {
  features: FeaturesSection['features'];
  selectedIndex: number;
  accordionItemProgress: number;
  onAccordionChange: (value: string) => void;
}

export const UserBasedFeaturesAccordion: FC<
  UserBasedFeaturesAccordionProps
> = ({ features, selectedIndex, accordionItemProgress, onAccordionChange }) => {
  return (
    <Accordion
      type="single"
      value={`item-${selectedIndex}`}
      onValueChange={onAccordionChange}
      className="flex w-full flex-1 flex-col gap-10"
    >
      {features.map((feature, index) => (
        <UserBasedFeaturesAccordionItem
          key={feature.id}
          index={index}
          title={feature.title}
          subtitle={feature.subtitle}
          ctaButtonText={feature.buttonText}
          ctaButtonUrl={feature.buttonUrl}
          isActive={index === selectedIndex}
          progress={index === selectedIndex ? accordionItemProgress : 0}
        />
      ))}
    </Accordion>
  );
};
