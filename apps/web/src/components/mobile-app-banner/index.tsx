import type { FC } from 'react';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { SmartPhoneIcon } from '@repo/icons/smart-phone-icon';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';

interface MobileAppBannerProps {
  onButtonClick: () => void;
  closeMobileBanner: () => void;
}

export const MobileAppBanner: FC<MobileAppBannerProps> = ({
  closeMobileBanner,
  onButtonClick,
}) => {
  return (
    <div className="fixed z-40 flex h-(--banner-height) w-full items-center justify-between gap-2 bg-linear-to-r from-[#222529] to-[#292622] py-3 pr-2 pl-3 tablet:hidden dark:from-[#e0eaf5] dark:to-[#f5ebe0]">
      <div className="flex items-center justify-center gap-3">
        <SmartPhoneIcon className="size-5 text-tertiary" />
        <p className="text-body-xs text-inverse">Chatly is now on mobile!</p>
      </div>
      <div className="flex items-center justify-center gap-3">
        <Button
          variant="none"
          size="none"
          className="flex items-center justify-center gap-2"
          onClick={onButtonClick}
        >
          <p className="text-body-sm font-medium text-inverse underline">
            Get App
          </p>
          <ArrowUpRightIcon className="size-3 text-inverse" />
        </Button>
        <Button
          variant="none"
          size="none"
          className="p-2 text-inverse"
          onClick={closeMobileBanner}
        >
          <XIcon className="size-4 text-inverse" />
        </Button>
      </div>
    </div>
  );
};
