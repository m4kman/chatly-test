import type { FC } from 'react';
import { Button } from '@repo/ui/button';

import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@repo/ui/dialog';
import { useHistoryDeleteDialog } from './use-history-delete';

export const HistoryDeleteDialog: FC = () => {
  const {
    handleChatDelete,
    deleteDescription,
    handleBulkDelete,
    isBulk,
    isChatDeleteDialogOpen,
    toggleChatDeleteDialog,
  } = useHistoryDeleteDialog();

  return (
    <Dialog open={isChatDeleteDialogOpen} onOpenChange={toggleChatDeleteDialog}>
      <DialogContent>
        <DialogHeader className="flex flex-row items-center justify-between border-b border-secondary pt-3 pr-3 pb-2 pl-4">
          <DialogTitle>Delete Chat</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogDescription className="px-4 py-2 text-body-md">
          {deleteDescription}
        </DialogDescription>
        <DialogFooter className="p-4">
          <DialogClose asChild>
            <Button variant="outline" shape="pill" size="md">
              Cancel
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              variant="error"
              size="md"
              shape="pill"
              onClick={isBulk ? handleBulkDelete : handleChatDelete}
            >
              Delete
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
