import type { FC } from 'react';

import type { SystemWebSearchResult } from '@/types/chat';

import { CitationDetails } from './citation-details';

interface CitationsTabProps {
  citations: SystemWebSearchResult[];
}
export const CitationsTab: FC<CitationsTabProps> = ({ citations }) => {
  if (citations.length === 0) return null;

  return (
    <div className="flex flex-col">
      {citations.map((cite) => (
        <CitationDetails
          key={cite.url}
          title={cite.title}
          url={cite.url}
          description={cite.content}
        />
      ))}
    </div>
  );
};
