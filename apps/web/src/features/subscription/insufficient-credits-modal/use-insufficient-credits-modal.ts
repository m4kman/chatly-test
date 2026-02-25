'use client';

import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useCallback } from 'react';
import { useShallow } from 'zustand/shallow';

export const useInsufficientCreditsModal = () => {
  const { isOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.INSUFFICIENT_CREDITS_MODAL),
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const handleOpenChange = useCallback(
    (open: boolean) => {
      setDialogOpen(DialogName.INSUFFICIENT_CREDITS_MODAL, open);
    },
    [setDialogOpen]
  );

  const handleGoToChatly = useCallback(() => {
    setDialogOpen(DialogName.INSUFFICIENT_CREDITS_MODAL, false);
  }, [setDialogOpen]);

  return {
    isOpen,
    handleOpenChange,
    handleGoToChatly,
  };
};
