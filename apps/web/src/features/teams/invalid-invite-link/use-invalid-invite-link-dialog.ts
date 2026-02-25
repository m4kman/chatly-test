'use client';

import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useCallback } from 'react';
import { useShallow } from 'zustand/shallow';

export const useInvalidInviteLinkDialog = () => {
  const { isOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.INVALID_INVITE_LINK_DIALOG),
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const handleOpenChange = useCallback(
    (open: boolean) => {
      setDialogOpen(DialogName.INVALID_INVITE_LINK_DIALOG, open);
    },
    [setDialogOpen]
  );

  return {
    isOpen,
    handleOpenChange,
  };
};
