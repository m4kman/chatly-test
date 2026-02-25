import type { REVISION_HISTORY_GROUPS } from './revisions-dropdown.constants';

import type { Revision } from '@/types/ai-docs';

export type RevisionGroup =
  | (typeof REVISION_HISTORY_GROUPS)[keyof typeof REVISION_HISTORY_GROUPS]
  | string;

export type GroupedRevisions = Record<RevisionGroup, Revision[]>;

export interface RevisionsDropdownItemProps {
  revisionId: string;
  title: string;
  changeLog: string;
  isCurrentRevision: boolean;
  onSelect: () => void;
}

export interface UseRevisionsDropdownItemProps {
  revisionId: string;
  title: string;
  onSelect: () => void;
}
