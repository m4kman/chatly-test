import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { TooltipPopoverName } from '@repo/constants/tooltip-popovers';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useTooltipStore } from '@repo/stores/tooltip-store';
import { useEffect, useMemo, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

export const usePromptBoxSettingsTooltip = () => {
  const [showOnboarding, setShowOnboarding] = useState(false);

  const isAnyDialogOpenState = useDialogStore((state) =>
    state.isAnyDialogOpen()
  );

  const isAnyDialogOpen = useMemo(() => {
    return isAnyDialogOpenState;
  }, [isAnyDialogOpenState]);

  const { setTooltipOpen, isAnyTooltipOpen, isPromptBoxTooltipOpen } =
    useTooltipStore(
      useShallow((state) => ({
        setTooltipOpen: state.setTooltipOpen,
        isAnyTooltipOpen: state.isAnyTooltipOpen(),
        isPromptBoxTooltipOpen: state.isTooltipOpen(
          TooltipPopoverName.IMAGE_SETTINGS
        ),
      }))
    );

  useEffect(() => {
    const hasSeenImageSettingsToolTip =
      localStorage.getItem(LOCAL_STORAGE_KEYS.HAS_SEEN_IMAGE_GEN_TOOLTIP) ===
      'true';
    if (!hasSeenImageSettingsToolTip) {
      localStorage.setItem(
        LOCAL_STORAGE_KEYS.HAS_SEEN_IMAGE_GEN_TOOLTIP,
        'true'
      );
      setTooltipOpen(TooltipPopoverName.IMAGE_SETTINGS, true);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAnyTooltipOpen]);

  useEffect(() => {
    if (isAnyDialogOpen) {
      setShowOnboarding(false);
      return;
    }

    setShowOnboarding(true);
  }, [isAnyDialogOpen]);

  return {
    open: isPromptBoxTooltipOpen,
    setOpenTooltip: (isOpen: boolean) => {
      setTooltipOpen(TooltipPopoverName.IMAGE_SETTINGS, isOpen);
      setTooltipOpen(TooltipPopoverName.APP_DOWNLOAD, !isOpen);
    },
    showOnboarding,
  };
};
