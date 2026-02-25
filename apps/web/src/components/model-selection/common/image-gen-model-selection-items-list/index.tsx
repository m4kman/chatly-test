import type { FC } from 'react';

import type { ImageGenModelSelectionItemsListProps } from './image-gen-model-selection-items-list.types';
import { SearchIcon } from '@repo/icons/search';

import { cn } from '@repo/ui/cn';
import { ModelSelectionItem } from '../model-selection-item';
import { ModelSelectionItemPosition } from './image-gen-model-selection-items-list.types';
import { useImageGenModelSelectionItemsList } from './use-image-gen-model-selection-items-list';

export const ImageGenModelSelectionItemsList: FC<
  ImageGenModelSelectionItemsListProps
> = ({ position, modelItemClickHandler, activeModel, searchText }) => {
  const { models, checkProAccessRequirement, shouldShowModels } =
    useImageGenModelSelectionItemsList(searchText);
  return (
    <div
      className={cn(
        'flex size-full flex-col items-start justify-start gap-0.5',
        {
          'gap-2': position === ModelSelectionItemPosition.BOTTOM_SHEET,
        }
      )}
    >
      {shouldShowModels ? (
        models.map((item) => {
          return (
            <ModelSelectionItem
              isCurrentItem={activeModel.name === item.name}
              key={item.name}
              name={item.name}
              model={item.model}
              description={item.description}
              image={item.image}
              isPro={item.isPro}
              isNew={item.isNew}
              bannerText={item.bannerText}
              modelItemClickHandler={modelItemClickHandler}
              showProBanner={checkProAccessRequirement({
                isPro: item.isPro,
                isModelSelection: true,
              })}
              position={position}
              showCreditsBanner={!!item.creditCount}
              creditCount={item.creditCount}
              isSvg={item.isSvg}
              styleId={item.styleId}
              utmParam=""
            />
          );
        })
      ) : (
        <div className="flex h-[329px] w-full flex-col items-center justify-center gap-2 p-2">
          <SearchIcon className="size-[18px] text-primary" />
          <span className="w-full text-center text-label-md text-primary">
            No result found for “{searchText}”
          </span>
        </div>
      )}
    </div>
  );
};
