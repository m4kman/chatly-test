'use client';

import type { LandingPageFooterItem } from '@repo/types/remote-config';
import type { FC } from 'react';
import * as React from 'react';

import { FooterItem } from './footer-item';

interface FooterContentProps {
  footerData: LandingPageFooterItem[];
}
export const FooterContent: FC<FooterContentProps> = ({ footerData }) => {
  return (
    <div className="grid w-full flex-1 grid-cols-1 items-start gap-x-6 gap-y-8 tablet:grid-cols-[repeat(auto-fill,156px)] tablet:gap-y-10 desktop-sm:gap-x-8 desktop-sm:px-4">
      {footerData.map((footer) => (
        <FooterItem key={footer.title} {...footer} />
      ))}
    </div>
  );
};
