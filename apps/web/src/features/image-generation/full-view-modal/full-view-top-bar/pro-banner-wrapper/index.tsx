import type { FC, PropsWithChildren } from 'react';

import { ProBanner } from '@/components/pro-banner';

interface ProBannerWrapperProps extends PropsWithChildren {
  shouldShowProTag: boolean;
}

export const ProBannerWrapper: FC<ProBannerWrapperProps> = ({
  children,
  shouldShowProTag,
}) => {
  return (
    <div className="relative hidden tablet:block">
      {children}
      {shouldShowProTag && (
        <ProBanner className="absolute inset-0 top-0 ml-auto max-h-fit max-w-fit -translate-y-1.5" />
      )}
    </div>
  );
};
