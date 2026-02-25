import type { FC } from 'react';
import type { ModelCardsSection as ModelCardsSectionProps } from '@/types/strapi/cluster-pages/cluster-page-components';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { Button } from '@repo/ui/button';

import Link from 'next/link';

import { ModelCard } from './model-card';
import { ModelCardsHeading } from './model-cards-heading';

export const ModelCardsSection: FC<ModelCardsSectionProps> = ({
  title,
  subtitle,
  buttonText,
  modelCards,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-16 px-4 py-20 tablet:px-10 laptop:p-20 desktop:p-32">
      <div className="flex w-full flex-col items-center gap-6 tablet:gap-8">
        <ModelCardsHeading title={title} subtitle={subtitle} />
        {buttonText && (
          <Link
            href={ABSOLUTE_ROUTES.ROOT}
            className="flex items-center gap-1 text-fixed"
            prefetch
          >
            <Button
              variant="primary"
              size="lg"
              className="rounded-xl px-[34px] tablet:px-9"
            >
              {buttonText}
            </Button>
          </Link>
        )}
      </div>
      <div className="flex w-full flex-col flex-wrap items-center justify-center gap-3 tablet:w-[656px] tablet:flex-row tablet:gap-4 laptop:w-[864px] desktop:w-[1184px] desktop:gap-6">
        {modelCards.map((card) => (
          <ModelCard key={card.modelName} {...card} />
        ))}
      </div>
    </div>
  );
};
