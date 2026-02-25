import type {FC} from 'react';

import { MiniAppsHomeBody } from './mini-apps-home-body';
import { MiniAppsHomeHeader } from './mini-apps-home-header';

export const MiniAppsHome: FC = () => {
  return (
    <div className="flex flex-col items-center gap-16 bg-primary px-4 py-16 tablet:px-6 tablet:py-24 xl:px-32">
      <MiniAppsHomeHeader />
      <MiniAppsHomeBody />
    </div>
  );
};
