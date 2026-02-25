import { useMemo } from 'react';

import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';

import { groupRevisions } from './revisions-dropdown.utils';

export const useRevisionsDropdown = () => {
  const { docRevisions, currentRevision, setCurrentRevision, loading } =
    useDocsChatContext();

  const groupedRevisions = useMemo(
    () => groupRevisions(docRevisions),
    [docRevisions]
  );

  return {
    docRevisions,
    groupedRevisions,
    currentRevision,
    setCurrentRevision,
    loading,
  };
};
