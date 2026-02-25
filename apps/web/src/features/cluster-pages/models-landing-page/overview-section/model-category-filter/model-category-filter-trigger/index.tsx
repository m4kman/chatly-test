import type { FC } from 'react';
import { ToggleSettingsIcon } from '@repo/icons/toggle-settings';
import { DropdownMenuIcon, DropdownMenuTrigger } from '@repo/ui/dropdown-menu';

interface ModelCategoryFilterTriggerProps {
  activeModel: string | null;
}
export const ModelCategoryFilterTrigger: FC<
  ModelCategoryFilterTriggerProps
> = ({ activeModel }) => {
  return (
    <DropdownMenuTrigger
      size="lg"
      className="mx-auto max-w-[216px] rounded-2xl px-3 py-2.5 data-[state=open]:text-secondary"
    >
      <ToggleSettingsIcon className="size-5" />
      <span className="line-clamp-1 flex-1 text-label-lg break-all text-secondary">
        {activeModel ?? 'Filter Models'}
      </span>
      <DropdownMenuIcon className="size-5 shrink-0 text-secondary" />
    </DropdownMenuTrigger>
  );
};
