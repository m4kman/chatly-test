'use client';

import type { FC } from 'react';

import { MobileAppBanner } from '@/components/mobile-app-banner';

import { useMobileDownloadAppBanner } from './use-mobile-download-app-banner';

export const MobileAppDownloadBanner: FC = () => {
  const { shouldShowMobileAppBanner, closeMobileBanner, onButtonClick } =
    useMobileDownloadAppBanner();
  if (!shouldShowMobileAppBanner) return null;

  return (
    <MobileAppBanner
      closeMobileBanner={closeMobileBanner}
      onButtonClick={onButtonClick}
    />
  );
};
