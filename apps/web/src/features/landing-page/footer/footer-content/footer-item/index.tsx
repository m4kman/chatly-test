import type { LandingPageFooterItem } from '@repo/types/remote-config';
import type { FC } from 'react';

import { FooterItemLink } from './footer-item-link';

export const FooterItem: FC<LandingPageFooterItem> = ({ title, links }) => {
  return (
    <div className="flex w-full flex-col items-start gap-6">
      <p className="text-heading-sm font-medium text-primary">{title}</p>

      <div className="flex flex-col gap-4 text-label-lg font-medium text-primary">
        {links.map((linkItemData) => (
          <FooterItemLink data={linkItemData} key={linkItemData.title} />
        ))}
      </div>
    </div>
  );
};
