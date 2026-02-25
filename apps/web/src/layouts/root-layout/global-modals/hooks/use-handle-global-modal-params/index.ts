import type { DialogName } from '@repo/constants/dialogs';
import { GLOBAL_MODAL_SEARCH_PARAMS } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect } from 'react';

export const useHandleGlobalModalParams = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const openGlobalModalParam = searchParams.get(
    GLOBAL_MODAL_SEARCH_PARAMS.OPEN
  );

  const openDialog = useDialogStore((state) => state.openDialog);
  const openGlobalModal = useCallback(() => {
    openDialog(openGlobalModalParam as DialogName);
  }, [openDialog, openGlobalModalParam]);

  useEffect(() => {
    if (openGlobalModalParam) {
      openGlobalModal();

      const currentParams = new URLSearchParams(window.location.search);
      currentParams.delete(GLOBAL_MODAL_SEARCH_PARAMS.OPEN);

      const newUrl = `${window.location.pathname}?${currentParams.toString()}`;
      router.replace(newUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openGlobalModalParam]);
};
