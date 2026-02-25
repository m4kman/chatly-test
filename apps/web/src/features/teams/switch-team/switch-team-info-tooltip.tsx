'use client';

import type { FC } from 'react';

import { DialogName } from '@repo/constants/dialogs';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { InfoIcon } from '@repo/icons/info';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useCallback, useEffect, useRef, useState } from 'react';

const AUTO_DISMISS_DELAY = 5000;

export const SwitchTeamInfoTooltip: FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const hasBeenOpened = useRef(false);

  const isCreateTeamDialogOpen = useDialogStore((state) =>
    state.isDialogOpen(DialogName.CREATE_TEAM_DIALOG)
  );

  const hideTooltip = useCallback(() => setIsVisible(false), []);

  useEffect(() => {
    if (isCreateTeamDialogOpen) {
      hasBeenOpened.current = true;
      return;
    }

    if (!hasBeenOpened.current) return;
    hasBeenOpened.current = false;

    if (localStorage.getItem(LOCAL_STORAGE_KEYS.HAS_SEEN_SWITCH_TEAM_TOOLTIP))
      return;

    localStorage.setItem(
      LOCAL_STORAGE_KEYS.HAS_SEEN_SWITCH_TEAM_TOOLTIP,
      'true'
    );
    setIsVisible(true);
  }, [isCreateTeamDialogOpen]);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(hideTooltip, AUTO_DISMISS_DELAY);
    return () => clearTimeout(timer);
  }, [isVisible, hideTooltip]);

  if (!isVisible) return null;

  return (
    <div
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          hideTooltip();
        }
      }}
      className="absolute top-full right-0 z-50 mt-2 w-[280px] animate-in cursor-pointer duration-200 fade-in slide-in-from-top-2"
      onClick={hideTooltip}
    >
      <div className="flex flex-col gap-1 rounded-xl border border-primary bg-surface p-3 shadow-[0px_8px_16px_0px_rgba(176,175,175,0.22)]">
        <div className="flex items-center gap-1">
          <InfoIcon className="size-5 shrink-0 text-primary" />
          <span className="text-label-md font-medium text-primary">
            Switch teams here
          </span>
        </div>
        <p className="text-label-md text-tertiary">
          Easily switch teams from this dropdown
        </p>
      </div>
    </div>
  );
};
