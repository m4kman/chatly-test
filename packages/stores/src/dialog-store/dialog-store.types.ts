import type { DialogName } from '@repo/constants/dialogs';

export interface DialogState {
  dialogs: Record<DialogName, boolean>;
  openDialog: (dialogName: DialogName) => void;
  closeDialog: (dialogName: DialogName) => void;
  setDialogOpen: (dialogName: DialogName, isOpen: boolean) => void;
  toggleDialog: (dialogName: DialogName) => void;
  isDialogOpen: (dialogName: DialogName) => boolean;
  closeAll: () => void;
  isAnyDialogOpen: () => boolean;
}
