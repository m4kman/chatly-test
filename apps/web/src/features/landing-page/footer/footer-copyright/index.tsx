import type { FC } from 'react';
import * as React from 'react';

import { FOOTER_COPYRIGHT_CLASSNAMES } from './footer-copyright.constants';

export const FooterCopyRight: FC = () => {
  return (
    <div className="flex flex-col gap-2 tablet:flex-row tablet:justify-between">
      <p className={FOOTER_COPYRIGHT_CLASSNAMES}>
        Beyond limitation. Enhanced Productivity
      </p>
      <p className={FOOTER_COPYRIGHT_CLASSNAMES}>
        © {new Date().getFullYear()} Vyro AI. All rights reserved.
      </p>
    </div>
  );
};
