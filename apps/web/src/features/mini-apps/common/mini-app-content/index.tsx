import type { FC } from 'react';

import { MiniAppDetails } from './mini-app-details';
import { MiniAppFormOutput } from './mini-app-form-output';
import { MiniAppFormUI } from './mini-app-form-ui';

export const MiniAppContent: FC = () => {
  return (
    <>
      <MiniAppDetails />
      <div className="grid w-full grid-cols-1 gap-6 desktop-sm:grid-cols-2 desktop-sm:items-stretch desktop-sm:gap-12">
        <div className="order-2 min-h-0 desktop-sm:order-1">
          <MiniAppFormUI />
        </div>
        <div className="relative order-1 min-h-0 w-full desktop-sm:order-2">
          <div className="min-h-0 desktop-sm:absolute desktop-sm:inset-0 desktop-sm:flex desktop-sm:flex-col">
            <MiniAppFormOutput />
          </div>
        </div>
      </div>
    </>
  );
};
