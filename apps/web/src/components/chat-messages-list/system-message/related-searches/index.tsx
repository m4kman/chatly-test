import type { FC } from 'react';
import { LayersIcon } from '@repo/icons/layers-icon';

import { Divider } from '@/components/divider';

import { SearchSuggestion } from './search-suggestion';

interface ChatRelatedSearchesProps {
  relatedSearches: string[];
}

export const ChatRelatedSearches: FC<ChatRelatedSearchesProps> = ({
  relatedSearches,
}) => {
  return (
    <div className="mt-6 flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <LayersIcon />
        <h4 className="text-markdown-h4 font-semibold text-primary">
          Related searches
        </h4>
      </div>
      <Divider />
      <div className="flex flex-col">
        {relatedSearches.slice(0, 3).map((search) => (
          <SearchSuggestion key={search} search={search} />
        ))}
      </div>
    </div>
  );
};
