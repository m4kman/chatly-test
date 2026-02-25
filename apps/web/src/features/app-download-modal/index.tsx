import type { FC } from 'react';
import { SmartPhoneIcon } from '@repo/icons/smart-phone-icon';
import { MobileAppVariant } from '@repo/types/mobile-app';
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogTitle,
} from '@repo/ui/dialog';

import { AppDownloadButton } from '@/components/app-download-button';

import { useAppDownloadModal } from './use-app-download-modal';

interface AppDownloadModalProps {
  iosLink: string;
  androidLink: string;
}
export const AppDownloadModal: FC<AppDownloadModalProps> = ({
  iosLink,
  androidLink,
}) => {
  const { isOpen, toggleAppDownloadModal, qrCode } = useAppDownloadModal();
  return (
    <Dialog open={isOpen} onOpenChange={toggleAppDownloadModal}>
      <DialogContent
        onOpenAutoFocus={(e) => {
          e.preventDefault();
        }}
        className="flex max-w-[327px] items-center justify-center gap-20 px-5 py-9 tablet:max-w-[702px] tablet:p-12"
      >
        <DialogCloseButton className="absolute top-1 right-1 size-11 text-secondary" />
        <div className="flex flex-col items-center justify-center gap-6 tablet:items-start">
          <div className="flex w-full flex-col items-center justify-center gap-5 tablet:w-fit tablet:items-start">
            <div className="flex items-center justify-center gap-3">
              <SmartPhoneIcon className="size-[22px] text-secondary tablet:size-7" />
              <DialogTitle className="text-heading-sm font-bold text-primary tablet:text-heading-lg">
                Get Mobile App
              </DialogTitle>
            </div>
            <p className="w-full text-center text-body-md text-secondary tablet:text-left tablet:text-body-lg">
              Your all-in-one AI chatbot for smarter conversations — now
              available on both Android and IOS.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-2">
            <AppDownloadButton
              variant={MobileAppVariant.APPLE}
              iosLink={iosLink}
              androidLink={androidLink}
            />
            <AppDownloadButton
              variant={MobileAppVariant.ANDROID}
              iosLink={iosLink}
              androidLink={androidLink}
            />
          </div>
        </div>
        <div className="hidden flex-col items-start justify-center gap-4 tablet:flex">
          <div
            className="relative size-[174px] text-primary"
            // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- QR code SVG generated internally
            dangerouslySetInnerHTML={{
              __html: qrCode,
            }}
          />
          <p className="w-full text-center text-body-sm font-medium text-secondary">
            Scan to download
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
