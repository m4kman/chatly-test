import { ChevronDownIcon } from '@repo/icons/chevron-down';
import { DropdownMenuTrigger } from '@repo/ui/dropdown-menu';

export const HistoryHeaderTrigger = () => {
  return (
    <DropdownMenuTrigger
      size="icon-md"
      className="data rounded-l-none bg-fill-inverse text-inverse ring-0 data-[state=open]:text-inverse"
    >
      <ChevronDownIcon className="stroke-[1.6]!" />
    </DropdownMenuTrigger>
  );
};
