import { MoreHorizontalIcon } from '@repo/icons/more-horizontal';
import { TrashIcon } from '@repo/icons/trash';
import { Button } from '@repo/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { useChatDeleteDialog } from '../../common/use-chat-delete-dialog';

export const BulkDeleteDropdown = ({ disabled }: { disabled: boolean }) => {
  const { toggleDialog } = useChatDeleteDialog();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="size-8 rounded-full bg-fill-secondary px-2 ring-0 hover:bg-fill-secondary-hover"
        asChild
      >
        <Button size="icon-sm" variant="icon-secondary" shape="pill">
          <MoreHorizontalIcon className="rotate-90 stroke-[1.8]!" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent size="sm" align="start">
        <DropdownMenuItem
          disabled={disabled}
          onClick={toggleDialog}
          className="text-critical"
        >
          <TrashIcon className="size-[18px]" />
          <p className="text-label-md">Delete selected</p>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
