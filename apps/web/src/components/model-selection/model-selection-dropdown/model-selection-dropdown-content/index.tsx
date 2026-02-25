import type { FC } from 'react';
import type { ModelSelectionDropdownContentProps } from './model-selection-dropdown-content.types';

import { FeatureList } from '@repo/constants/features';

import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { SearchIcon } from '@repo/icons/search';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { DropdownMenuContent } from '@repo/ui/dropdown-menu';

import { ScrollArea, ScrollBar } from '@repo/ui/scroll-area';
import { usePathname } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Input } from '@/components/input';
import { LinkButton } from '@/components/link-button';
import { useCurrentPageModels } from '@/hooks/use-current-page-models';
import { useSearch } from '@/hooks/use-search';
import { ChatModelSelectionItemsList } from '../../common/chat-model-selection-items-list';
import { ImageGenModelSelectionItemsList } from '../../common/image-gen-model-selection-items-list';
import { ModelSelectionItemPosition } from '../../common/image-gen-model-selection-items-list/image-gen-model-selection-items-list.types';
import { ProviderFilterDropdown } from '../../common/provider-filter-dropdown';

export const ModelSelectionDropdownContent: FC<
  ModelSelectionDropdownContentProps
> = ({ modelItemClickHandler, activeModel, isOpen }) => {
  const pathname = usePathname();
  const { searchText, handleSearch } = useSearch(isOpen);
  const { feature } = useCurrentPageModels();
  const externalLinks = useRemoteConfigStoreContext(
    (state) => state.externalLinks
  );
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const helpLink = useMemo(() => {
    if (pathname.startsWith(ABSOLUTE_ROUTES.IMAGE)) {
      return externalLinks.IMAGE_GENERATION_HELP;
    }

    return externalLinks.MODELS;
  }, [pathname, externalLinks]);

  return (
    <DropdownMenuContent
      align="start"
      data-lenis-prevent
      className="mt-2 hidden h-[440px] w-[314px] flex-col items-center justify-start gap-2 overflow-hidden rounded-2xl border border-secondary p-0 pt-2 shadow-sm tablet:flex"
      side="bottom"
    >
      <div className="flex w-full items-center justify-between px-2">
        <div className="flex w-full items-center gap-2 p-1">
          <Input
            startSlot={<SearchIcon className="size-[18px] text-secondary" />}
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
      </div>
      <ScrollArea
        className="flex size-full shrink flex-col px-2"
        scrollHideDelay={0}
        type="hover"
      >
        {feature === FeatureList.AI_CHAT ? (
          <ChatModelSelectionItemsList
            searchText={searchText}
            activeModel={activeModel}
            position={ModelSelectionItemPosition.DROPDOWN}
            modelItemClickHandler={modelItemClickHandler}
            selectedProvider={selectedProvider}
          />
        ) : (
          <ImageGenModelSelectionItemsList
            searchText={searchText}
            activeModel={activeModel}
            position={ModelSelectionItemPosition.DROPDOWN}
            modelItemClickHandler={modelItemClickHandler}
          />
        )}
        <ScrollBar orientation="vertical" className="w-1" />
      </ScrollArea>
      <div className="flex w-full justify-start border-t border-primary p-4 pt-3">
        <LinkButton
          variant="secondary"
          size="xs"
          href={helpLink}
          target="_blank"
          rel="noopener noreferrer"
          endSlot={<ArrowUpRightIcon />}
        >
          Learn more about models capabilities
        </LinkButton>
      </div>
    </DropdownMenuContent>
  );
};
