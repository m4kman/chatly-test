import type { FC } from 'react';

import { ClockIcon } from '@repo/icons/clock';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { ScrollArea } from '@repo/ui/scroll-area';

import { RevisionsDropdownItem } from './revisions-dropdown-item';
import { useRevisionsDropdown } from './use-revisions-dropdown';

export const RevisionsDropdown: FC = () => {
  const {
    groupedRevisions,
    currentRevision,
    setCurrentRevision,
    loading,
    docRevisions,
  } = useRevisionsDropdown();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="hidden items-center gap-1.5 rounded-full font-medium text-nowrap text-primary ring-0 hover:bg-fill data-[state=open]:bg-fill-secondary data-[state=open]:ring-0 data-[state=open]:hover:bg-fill tablet:flex tablet:max-w-full"
        disabled={loading || docRevisions.length === 0}
      >
        <ClockIcon className="block stroke-[1.5]" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        side="right"
        sideOffset={-30}
        alignOffset={48}
        className="w-[320px] gap-2.5 overflow-hidden rounded-[20px] p-2 pt-4"
      >
        <ScrollArea
          className="scrollbar-none flex size-full max-h-[522px] overflow-auto"
          scrollHideDelay={0}
          type="hover"
        >
          <div className="flex grow flex-col gap-2">
            {Object.entries(groupedRevisions).map(([group, revisions]) => (
              <div key={group} className="flex flex-col gap-2">
                <p className="px-2 text-label-md text-tertiary">{group}</p>
                <div className="flex flex-col gap-[10px]">
                  {revisions.map((revision) => (
                    <RevisionsDropdownItem
                      key={revision.id}
                      revisionId={revision.id}
                      title={revision.title}
                      changeLog={revision.change_log}
                      isCurrentRevision={currentRevision?.id === revision.id}
                      onSelect={() => setCurrentRevision(revision)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
