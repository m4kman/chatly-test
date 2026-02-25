import type { TooltipState } from './tooltip-store.types';
import { TooltipPopoverName } from '@repo/constants/tooltip-popovers';
import { typedObjectKeys } from '@repo/utils/object';

import { create } from 'zustand';

export const useTooltipStore = create<TooltipState>()((set, get) => ({
  tooltips: {
    [TooltipPopoverName.APP_DOWNLOAD]: false,
    [TooltipPopoverName.HISTORY_POPOVER]: false,
    [TooltipPopoverName.IMAGE_SETTINGS]: false,
    [TooltipPopoverName.MODE_SELECTION]: false,
  },

  openTooltip: (tooltipName) =>
    set((state) => ({
      tooltips: {
        ...state.tooltips,
        [tooltipName]: true,
      },
    })),

  closeTooltip: (tooltipName) =>
    set((state) => ({
      tooltips: {
        ...state.tooltips,
        [tooltipName]: false,
      },
    })),

  setTooltipOpen: (tooltipName, isOpen) =>
    set((state) => ({
      tooltips: {
        ...state.tooltips,
        [tooltipName]: isOpen,
      },
    })),

  toggleTooltip: (tooltipName) =>
    set((state) => ({
      tooltips: {
        ...state.tooltips,
        [tooltipName]: !state.tooltips[tooltipName],
      },
    })),

  isTooltipOpen: (tooltipName) => get().tooltips[tooltipName],

  isAnyTooltipOpen: () =>
    Object.values(get().tooltips).some((isOpen) => isOpen),

  closeAll: () => {
    set((state) => ({
      tooltips: typedObjectKeys(state.tooltips).reduce(
        (acc, tooltipName) => ({
          ...acc,
          [tooltipName]: false,
        }),
        {} as Record<TooltipPopoverName, boolean>
      ),
    }));
  },
}));
