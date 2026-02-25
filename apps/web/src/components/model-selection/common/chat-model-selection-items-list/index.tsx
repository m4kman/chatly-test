import type { FC } from 'react';

import type { ChatModelSelectionItemsListProps } from './chat-model-selection-items-list.types';
import { SearchIcon } from '@repo/icons/search';
import { cn } from '@repo/ui/cn';

import { typedObjectEntries } from '@repo/utils/object';
import { Fragment } from 'react';
import { ModelSelectionItem } from '../model-selection-item';
import { CATEGORY_ORDER } from './chat-model-selection-items-list.constants';
import { ModelSelectionItemPosition } from './chat-model-selection-items-list.types';
import { useChatModelSelectionItemsList } from './use-chat-model-selection-items-list';

export const ChatModelSelectionItemsList: FC<
  ChatModelSelectionItemsListProps
> = ({
  position,
  modelItemClickHandler,
  activeModel,
  searchText,
  selectedProvider,
}) => {
  const { filteredModels, checkProAccessRequirement, shouldShowModels } =
    useChatModelSelectionItemsList(searchText, selectedProvider);

  return (
    <div
      className={cn('flex w-full flex-col items-start justify-start gap-1', {
        'gap-2': position === ModelSelectionItemPosition.BOTTOM_SHEET,
      })}
    >
      {shouldShowModels ? (
        typedObjectEntries(filteredModels)
          .sort(
            (a, b) =>
              CATEGORY_ORDER.indexOf(a[0]) - CATEGORY_ORDER.indexOf(b[0])
          )
          .map(
            ([category, models]) =>
              models?.length > 0 && (
                <Fragment key={category}>
                  <p className="p-2 pb-1 text-label-sm font-medium text-tertiary">
                    {category} models
                  </p>
                  {models?.map((item) => (
                    <ModelSelectionItem
                      key={item.name}
                      isCurrentItem={activeModel.name === item.name}
                      name={item.name}
                      model={item.model}
                      description={item.description}
                      image={item.image}
                      isPro={item.isPro}
                      isNew={item.isNew}
                      bannerText={item.bannerText}
                      modelItemClickHandler={modelItemClickHandler}
                      position={position}
                      isSvg={false}
                      styleId=""
                      utmParam={item.utmParam}
                      creditCount={0}
                      showCreditsBanner={false}
                      showProBanner={checkProAccessRequirement({
                        isPro: item.isPro,
                        isModelSelection: true,
                      })}
                    />
                  ))}
                </Fragment>
              )
          )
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
