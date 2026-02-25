'use client';

import type { FC } from 'react';
import { MobileAppVariant } from '@repo/types/mobile-app';

import { AppDownloadButton } from './app-download-button';

interface FooterBrandProps {
  iosLink: string;
  androidLink: string;
}

export const AppDownloadLinks: FC<FooterBrandProps> = ({
  iosLink,
  androidLink,
}) => {
  const mobileLinks = [
    {
      variant: MobileAppVariant.APPLE,
      link: iosLink,
    },
    {
      variant: MobileAppVariant.ANDROID,
      link: androidLink,
    },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      {mobileLinks.map((link) => (
        <AppDownloadButton
          key={link.variant}
          variant={link.variant}
          className="dark w-[126px] xl:w-[132px]"
          iosLink={link.link}
          androidLink={link.link}
        />
      ))}
    </div>
  );
};
