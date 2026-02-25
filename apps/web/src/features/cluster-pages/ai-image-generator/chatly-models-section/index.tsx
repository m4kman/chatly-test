import type { FC } from 'react';

import type { ModelCard } from '@/types/strapi/cluster-pages/cluster-page-components';

import { ModelsBentoGrid } from './models-bento-grid';
import { ModelsCtaButton } from './models-cta-button';

interface ChatlyModelsSectionProps {
  title: string;
  subtitle: string;
  buttonText: string;
  modelCards: ModelCard[];
}

export const ChatlyModelsSection: FC<ChatlyModelsSectionProps> = ({
  title,
  subtitle,
  buttonText,
  modelCards,
}) => {
  return (
    <div className="px-4 py-8 tablet:px-8 tablet:py-12 desktop-sm:px-16 desktop-sm:pt-[120px] desktop-sm:pb-20 desktop:px-[120px]">
      <div className="mx-auto flex max-w-[1408px] flex-col items-center justify-between gap-7 desktop-sm:flex-row desktop-sm:gap-[100px]">
        <div className="flex max-w-[704px] flex-col items-start gap-4 desktop-sm:max-w-[710px] desktop-sm:gap-8">
          <div className="flex flex-col items-start gap-3 desktop-sm:gap-4">
            <h2 className="text-heading-sm font-semibold text-primary tablet:text-heading-lg desktop-sm:text-display-xs">
              {title}
            </h2>
            <p className="text-label-sm text-secondary tablet:text-label-xs desktop-sm:text-heading-xs">
              {subtitle}
            </p>
          </div>
          <ModelsCtaButton buttonText={buttonText} />
        </div>
        <ModelsBentoGrid modelCards={modelCards} />
      </div>
    </div>
  );
};
