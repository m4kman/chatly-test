'use client';

import type { FC } from 'react';
import type { Memory } from '@/types/chat';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { Dialog, DialogContent } from '@repo/ui/dialog';

import { Sheet, SheetContent } from '@repo/ui/sheet';
import { useCallback } from 'react';
import { useShallow } from 'zustand/shallow';

import { useIsTablet } from '@/hooks/media-query';
import { ManageMemoriesContent } from './manage-memories-content';

interface ManageMemoriesProps {
  memories?: Memory[];
}

export const ManageMemories: FC<ManageMemoriesProps> = ({ memories }) => {
  const isTablet = useIsTablet();
  const { isDialogOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isDialogOpen: state.isDialogOpen(DialogName.MANAGE_MEMORIES),
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const setIsOpen = useCallback(
    (open: boolean) => {
      setDialogOpen(DialogName.MANAGE_MEMORIES, open);
    },
    [setDialogOpen]
  );

  if (isTablet) {
    return (
      <Dialog open={isDialogOpen} onOpenChange={(open) => setIsOpen(open)}>
        <DialogContent className="flex h-[800px] max-h-[80vh] w-full max-w-[720px] flex-col gap-6 bg-primary p-6 desktop-sm:max-w-[1000px]">
          <ManageMemoriesContent memories={memories} />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Sheet open={isDialogOpen} onOpenChange={(open) => setIsOpen(open)}>
      <SheetContent
        side="bottom"
        className="flex h-[90dvh] w-full flex-col gap-6 rounded-t-3xl p-6"
      >
        <ManageMemoriesContent memories={memories} showDropdownTrigger />
      </SheetContent>
    </Sheet>
  );
};
