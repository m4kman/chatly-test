import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { cn } from '@repo/ui/cn';

import { MainAppToolItem } from './main-app-tool-item';

export const MainAppToolsSection: FC<PropsWithClassName> = ({ className }) => {
  const mainAppFeaturesSection = useRemoteConfigStoreContext(
    (state) => state.miniAppsConfig.mainAppFeaturesSection
  );

  if (!mainAppFeaturesSection) return null;

  const { heading, features } = mainAppFeaturesSection;

  return (
    <div
      className={cn(
        'mx-auto flex w-full max-w-[1168px] flex-col items-start gap-4',
        className
      )}
    >
      <h2 className="text-heading-xs font-medium text-primary">{heading}</h2>
      <div className="grid w-full grid-cols-2 gap-4 laptop:grid-cols-3">
        {features.map((feature) => (
          <MainAppToolItem
            key={feature.name}
            featureUrl={feature.url}
            featureName={feature.name}
            featureImage={feature.image}
            featureIcon={feature.icon}
          />
        ))}
      </div>
    </div>
  );
};
