import type { FeatureList } from '@repo/constants/features';
import type { FC } from 'react';

import type { Counts } from '@/types/chat-history';
import { SearchIcon } from '@repo/icons/search';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { useState } from 'react';
import { Input } from '@/components/input';
import { HistorySectionFilter } from '@/layouts/sidebar-layout/sidebar/sidebar-body/sidebar-body-content/history-section/history-section-filter';

interface HistorySearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedFeature: FeatureList | null;
  setSelectedFeature: (feature: FeatureList | null) => void;
  counts?: Counts;
}

export const HistorySearchBar: FC<HistorySearchBarProps> = ({
  searchQuery,
  setSearchQuery,
  selectedFeature,
  setSelectedFeature,
  counts,
}) => {
  const [historyFilterOpen, setHistoryFilterOpen] = useState(false);

  return (
    <div className="flex items-center gap-x-2">
      <Input
        startSlot={
          <SearchIcon className="size-5 stroke-[1.8]! text-secondary" />
        }
        endSlot={
          searchQuery.length > 0 && (
            <Button
              type="button"
              size="none"
              variant="none"
              onClick={() => setSearchQuery('')}
            >
              <XIcon className="size-5 stroke-[1.8]! text-secondary" />
            </Button>
          )
        }
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search chats..."
        className="flex-1 text-body-sm text-primary"
      />
      <HistorySectionFilter
        selectedFeature={selectedFeature}
        setSelectedFeature={setSelectedFeature}
        size="icon-sm"
        count={counts}
        historyFilterOpen={historyFilterOpen}
        setHistoryFilterOpen={setHistoryFilterOpen}
      />
    </div>
  );
};
