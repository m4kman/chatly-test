import type { FC } from 'react';

import type { ModelSelectionBottomSheetProps } from './model-selection-bottom-sheet.types';
import { FeatureList } from '@repo/constants/features';

import { SearchIcon } from '@repo/icons/search';
import {
  Sheet,
  SheetCloseButton,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@repo/ui/sheet';
import { Input } from '@/components/input';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';

import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';
import { ChatModelSelectionItemsList } from '../common/chat-model-selection-items-list';
import { ImageGenModelSelectionItemsList } from '../common/image-gen-model-selection-items-list';
import { ModelSelectionItemPosition } from '../common/image-gen-model-selection-items-list/image-gen-model-selection-items-list.types';
import { ProviderFilterDropdown } from '../common/provider-filter-dropdown';
import { useModelSelectionBottomSheet } from './use-model-selection-bottom-sheet';

export const ModelSelectionBottomSheet: FC<ModelSelectionBottomSheetProps> = ({
  isOpen,
  setIsOpen,
  modelItemClickHandler,
  activeModel,
}) => {
  const {
    searchText,
    handleSearch,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    feature,
    selectedProvider,
    setSelectedProvider,
  } = useModelSelectionBottomSheet({
    isOpen,
    setIsOpen,
  });

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        side="bottom"
        className="h-full max-h-screen w-full rounded-t-2xl border-none p-0 transition-all duration-150 ease-in-out"
      >
        <SheetHeader
          className="flex h-16 w-full flex-row items-center justify-between border-b border-b-secondary p-4 text-left"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <SheetTitle className="text-body-lg font-medium text-primary">
            Select Model
          </SheetTitle>
          <SheetCloseButton />
        </SheetHeader>
        <div className="flex h-[calc(100%-64px)] flex-col items-center justify-start gap-2 px-2 py-3">
          <div className="flex w-full items-center justify-between gap-2 p-1">
            <Input
              startSlot={<SearchIcon className="size-5 text-secondary" />}
              placeholder="Search..."
              className="text-body-sm text-primary placeholder:hover:text-tertiary"
              onChange={handleSearch}
            />
            {feature === FeatureList.AI_CHAT && (
              <ProviderFilterDropdown
                selectedProvider={selectedProvider}
                setSelectedProvider={setSelectedProvider}
              />
            )}
          </div>
          <div className="h-[calc(100%-36px)] w-full overflow-y-auto">
            {feature === FeatureList.AI_CHAT ? (
              <ChatModelSelectionItemsList
                searchText={searchText}
                activeModel={activeModel}
                modelItemClickHandler={modelItemClickHandler}
                position={ModelSelectionItemPosition.BOTTOM_SHEET}
                selectedProvider={selectedProvider}
              />
            ) : (
              <ImageGenModelSelectionItemsList
                searchText={searchText}
                activeModel={activeModel}
                modelItemClickHandler={modelItemClickHandler}
                position={ModelSelectionItemPosition.BOTTOM_SHEET}
              />
            )}
          </div>
        </div>
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Sheet}
          title="Model Selection Bottom sheet"
          description="This is the description for model selection bottom sheet"
        />
      </SheetContent>
    </Sheet>
  );
};
