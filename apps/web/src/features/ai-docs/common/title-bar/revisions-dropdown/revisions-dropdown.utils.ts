import type {
  GroupedRevisions,
  RevisionGroup,
} from './revisions-dropdown.types';
import type { Revision } from '@/types/ai-docs';

import { THIRTY_DAYS_AGO, TODAY, WEEK, YESTERDAY } from '@repo/constants/date';
import dayjs from 'dayjs';

import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import { REVISION_HISTORY_GROUPS } from './revisions-dropdown.constants';

dayjs.extend(isSameOrAfter);

const getRevisionGroupKey = (revisionDate: dayjs.Dayjs): RevisionGroup => {
  let groupKey: string;

  if (revisionDate.isSame(TODAY, 'day')) {
    groupKey = REVISION_HISTORY_GROUPS.TODAY;
  } else if (revisionDate.isSame(YESTERDAY, 'day')) {
    groupKey = REVISION_HISTORY_GROUPS.YESTERDAY;
  } else if (revisionDate.isSameOrAfter(WEEK, 'day')) {
    groupKey = REVISION_HISTORY_GROUPS.PREVIOUS_WEEK;
  } else if (revisionDate.isSameOrAfter(THIRTY_DAYS_AGO, 'day')) {
    groupKey = REVISION_HISTORY_GROUPS.PREVIOUS_30_DAYS;
  } else {
    groupKey = revisionDate.format('MMMM YYYY');
  }

  return groupKey;
};

export const sortRevisions = (revisions: Revision[]): Revision[] => {
  return [...revisions].sort(
    (a, b) => dayjs(b.updated_at).valueOf() - dayjs(a.updated_at).valueOf()
  );
};

export const groupRevisions = (revisionList: Revision[]): GroupedRevisions => {
  const groups: GroupedRevisions = {};
  const sortedRevisions = sortRevisions(revisionList);

  sortedRevisions.forEach((revision) => {
    const revisionDate = dayjs(revision.updated_at);
    const groupKey = getRevisionGroupKey(revisionDate);

    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }

    groups[groupKey].push(revision);
  });

  return groups;
};
