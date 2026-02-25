import type { FC } from 'react';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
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

interface ClearChatDialogProps {
  isDialogOpen: boolean;
  toggleDialog: () => void;
  handleFlushChat: () => Promise<void>;
  isClearingChat: boolean;
}

export const ClearChatDialog: FC<ClearChatDialogProps> = ({
  isDialogOpen,
  toggleDialog,
  handleFlushChat,
  isClearingChat,
}) => {
  return (
    <Dialog
      open={isDialogOpen}
      onOpenChange={(_) => {
        if (isClearingChat) return;
        toggleDialog();
      }}
    >
      <DialogContent>
        <DialogHeader className="flex flex-row items-center justify-between border-b border-secondary pt-3 pr-3 pb-2 pl-4">
          <DialogTitle>Clear Chat Memory</DialogTitle>
          <DialogCloseButton className={cn({ invisible: isClearingChat })} />
        </DialogHeader>
        <DialogDescription className="px-4 py-2 text-body-md">
          Are you certain you wish to clear this chat&apos;s memory? This
          conversation will be permanently removed and cannot be recovered.
        </DialogDescription>
        <DialogFooter className="p-4">
          <DialogClose asChild>
            <Button
              variant="outline"
              shape="pill"
              size="md"
              disabled={isClearingChat}
            >
              Cancel
            </Button>
          </DialogClose>
          <Button
            variant="error"
            size="md"
            shape="pill"
            onClick={handleFlushChat}
            disabled={isClearingChat}
          >
            {isClearingChat ? 'Clearing...' : 'Clear'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
