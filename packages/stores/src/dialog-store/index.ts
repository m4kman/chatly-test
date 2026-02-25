import type { DialogState } from './dialog-store.types';

import { DialogName } from '@repo/constants/dialogs';
import { typedObjectKeys } from '@repo/utils/object';
import { create } from 'zustand';

export const useDialogStore = create<DialogState>()((set, get) => ({
  dialogs: {
    [DialogName.DAILY_LIMIT]: false,
    [DialogName.DISCOUNT_MODAL]: false,
    [DialogName.PRO_MODAL]: false,
    [DialogName.HISTORY_POPOVER]: false,
    [DialogName.CHAT_DELETE_DIALOG]: false,
    [DialogName.FULL_VIEW_IMAGE_DIALOG]: false,
    [DialogName.USAGE_POPOVER]: false,
    [DialogName.ONBOARDING_MODAL]: false,
    [DialogName.MOBILE_APP_DOWNLOAD]: false,
    [DialogName.GROWTH_CAMPAIGN_MODAL]: false,
    [DialogName.FEEDBACK_MODAL]: false,
    [DialogName.FEEDBACK_POPOVER]: false,
    [DialogName.SUBSCRIPTION_POPUP]: false,
    [DialogName.BASIC_TO_STANDARD_MODAL]: false,
    [DialogName.SETTINGS_DIALOG]: false,
    [DialogName.IMAGE_INSPIRATION_FULL_VIEW]: false,
    [DialogName.IMAGE_GEN_ONBOARDING_MODAL]: false,
    [DialogName.DOC_EXPORT_MODAL]: false,
    [DialogName.CHAT_MEDIA_CAROUSEL]: false,
    [DialogName.DOCS_INSPIRATION_FULL_VIEW]: false,
    [DialogName.MANAGE_MEMORIES]: false,
    [DialogName.MINI_APP_FORM_OUTPUT_FULL_VIEW]: false,
    [DialogName.CLEAR_DOCS_CHAT]: false,
    [DialogName.CREATE_TEAM_DIALOG]: false,
    [DialogName.JOIN_TEAM_DIALOG]: false,
    [DialogName.INVITE_MEMBER_DIALOG]: false,
    [DialogName.INVALID_INVITE_LINK_DIALOG]: false,
    [DialogName.SUBSCRIPTION_SUCCESS_MODAL]: false,
    [DialogName.INSUFFICIENT_CREDITS_MODAL]: false,
    [DialogName.BUY_CREDITS_MODAL]: false,
    [DialogName.CREDITS_ADDED_MODAL]: false,
  },

  openDialog: (dialogName) =>
    set((state) => ({
      dialogs: {
        ...state.dialogs,
        [dialogName]: true,
      },
    })),

  closeDialog: (dialogName) =>
    set((state) => ({
      dialogs: {
        ...state.dialogs,
        [dialogName]: false,
      },
    })),

  setDialogOpen: (dialogName, isOpen) =>
    set((state) => ({
      dialogs: {
        ...state.dialogs,
        [dialogName]: isOpen,
      },
    })),

  toggleDialog: (dialogName) =>
    set((state) => ({
      dialogs: {
        ...state.dialogs,
        [dialogName]: !state.dialogs[dialogName],
      },
    })),

  isDialogOpen: (dialogName) => get().dialogs[dialogName],

  isAnyDialogOpen: () => Object.values(get().dialogs).some((isOpen) => isOpen),

  closeAll: () =>
    set((state) => ({
      dialogs: typedObjectKeys(state.dialogs).reduce(
        (acc, key) => ({
          ...acc,
          [key]: false,
        }),
        {} as Record<DialogName, boolean>
      ),
    })),
}));
