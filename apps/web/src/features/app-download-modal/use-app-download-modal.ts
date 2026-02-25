import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useShallow } from 'zustand/react/shallow';

interface UseAppDownloadModalReturn {
  isOpen: boolean;
  toggleAppDownloadModal: () => void;
  qrCode: string;
}

export const useAppDownloadModal = (): UseAppDownloadModalReturn => {
  const { isAppDownloadModalOpen, toggleAppDownloadModal } = useDialogStore(
    useShallow((state) => ({
      isAppDownloadModalOpen: state.isDialogOpen(
        DialogName.MOBILE_APP_DOWNLOAD
      ),
      toggleAppDownloadModal: state.toggleDialog,
    }))
  );

  const { qr: qrCode } = useRemoteConfigStoreContext(
    (state) => state.mobileAppDownload
  );

  return {
    isOpen: isAppDownloadModalOpen,
    toggleAppDownloadModal: () =>
      toggleAppDownloadModal(DialogName.MOBILE_APP_DOWNLOAD),
    qrCode,
  };
};
