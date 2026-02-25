import type { FC } from 'react';

import type { ModelCard } from '@/types/strapi/cluster-pages/cluster-page-components';

import { BentoGridItem } from './bento-grid-item';
import {
  DEFAULT_BENTO_CLASSNAME,
  MODELS_BENTO_GRID_CLASSNAMES,
} from './models-bento-grid.constants';

interface ModelsBentoGridProps {
  modelCards: ModelCard[];
}

export const ModelsBentoGrid: FC<ModelsBentoGridProps> = ({ modelCards }) => {
  return (
    <div className="grid w-full max-w-[704px] grid-cols-2 grid-rows-[repeat(6,79.5px)] gap-[6px] desktop-sm:max-w-[417px]">
      {modelCards.map((card, index) => (
        <BentoGridItem
          key={card.id}
          bgImage={card.modelImage.url}
          modelIcon={card.icon.url}
          modelName={card.modelName}
          description={card.description}
          buttonUrl={card.link}
          className={
            MODELS_BENTO_GRID_CLASSNAMES[index] ?? DEFAULT_BENTO_CLASSNAME
          }
        />
      ))}
    </div>
  );
};
