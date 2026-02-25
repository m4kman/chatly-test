import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';

export const useSubscriptionPopup = () => {
  const router = useRouter();
  const subscriptionPopupRef = useRef({
    pushedState: false,
    closedByPopState: false,
  });
  const isAlreadyFocusedRef = useRef(false);

  const { isOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.dialogs[DialogName.SUBSCRIPTION_POPUP],
      setDialogOpen: state.setDialogOpen,
    }))
  );
  const setIsOpen = useCallback(
    (open: boolean) => setDialogOpen(DialogName.SUBSCRIPTION_POPUP, open),
    [setDialogOpen]
  );

  const handleInteractOutside = useCallback((event: Event) => {
    if (!(event.target instanceof HTMLElement)) return;
    const churnkeyApp = document.getElementById('ck-app');
    if (churnkeyApp?.contains(event.target)) {
      event.preventDefault();
    }
  }, []);

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) {
        const churnkeyApp = document.getElementById('ck-app');
        if (churnkeyApp) {
          return;
        }
      }
      setIsOpen(open);
    },
    [setIsOpen]
  );

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleFocusCapture = (e: FocusEvent) => {
      e.stopPropagation();
      if (isAlreadyFocusedRef.current) return;
      const lastFocused = e.target as HTMLElement;
      const churnkeyApp = document.getElementById('ck-app');

      if (lastFocused && churnkeyApp?.contains(lastFocused)) {
        isAlreadyFocusedRef.current = true;
        lastFocused.focus();
      }
    };

    document.addEventListener('focusin', handleFocusCapture, true);

    return () => {
      document.removeEventListener('focusin', handleFocusCapture, true);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    subscriptionPopupRef.current.pushedState = true;

    const handlePopState = () => {
      subscriptionPopupRef.current.closedByPopState = true;
      setIsOpen(false);
    };

    window.history.pushState({ subscriptionPopupOpen: true }, '');
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    if (isOpen) return;

    if (
      subscriptionPopupRef.current.pushedState &&
      !subscriptionPopupRef.current.closedByPopState
    ) {
      router.back();
    }
    subscriptionPopupRef.current.pushedState = false;
    subscriptionPopupRef.current.closedByPopState = false;
  }, [isOpen, router]);

  return {
    isOpen,
    handleInteractOutside,
    handleOpenChange,
  };
};
