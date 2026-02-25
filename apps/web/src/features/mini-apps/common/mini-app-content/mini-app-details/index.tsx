import type { FC } from 'react';

import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';

export const MiniAppDetails: FC = () => {
  const { appName, appDescription } = useMiniAppContext();
  return (
    <div className="flex flex-col items-start gap-2">
      <h1 className="text-body-lg font-medium text-secondary tablet:text-heading-sm desktop-sm:text-heading-xl">
        {appName}
      </h1>
      <p className="text-body-sm text-tertiary tablet:text-body-md">
        {appDescription}
      </p>
    </div>
  );
};
