import type { TooltipPopoverName } from '@repo/constants/tooltip-popovers';

export interface TooltipState {
  tooltips: Record<TooltipPopoverName, boolean>;
  openTooltip: (tooltipName: TooltipPopoverName) => void;
  closeTooltip: (tooltipName: TooltipPopoverName) => void;
  setTooltipOpen: (tooltipName: TooltipPopoverName, isOpen: boolean) => void;
  toggleTooltip: (tooltipName: TooltipPopoverName) => void;
  isTooltipOpen: (tooltipName: TooltipPopoverName) => boolean;
  closeAll: () => void;
  isAnyTooltipOpen: () => boolean;
}
