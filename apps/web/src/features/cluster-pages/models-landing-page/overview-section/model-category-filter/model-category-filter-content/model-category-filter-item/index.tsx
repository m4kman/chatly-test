import type { FC } from 'react';
import { CheckIcon } from '@repo/icons/check';
import { cn } from '@repo/ui/cn';
import { DropdownMenuCheckboxItem } from '@repo/ui/dropdown-menu';

interface ModelCategoryFilterItemProps {
  selectedValue: string | null;
  filterLabel: string;
  onSelectItem: () => void;
}
export const ModelCategoryFilterItem: FC<ModelCategoryFilterItemProps> = ({
  filterLabel,
  selectedValue,
  onSelectItem,
}) => {
  const isSelected =
    filterLabel === 'All'
      ? selectedValue === null
      : selectedValue === filterLabel;

  return (
    <DropdownMenuCheckboxItem.Root
      checked={isSelected}
      className={cn('rounded-xl text-label-md', {
        'bg-fill-variant-active': isSelected,
      })}
      onSelect={onSelectItem}
    >
      {filterLabel}
      <DropdownMenuCheckboxItem.End>
        <CheckIcon className="size-[18px] shrink-0" />
      </DropdownMenuCheckboxItem.End>
    </DropdownMenuCheckboxItem.Root>
  );
};
