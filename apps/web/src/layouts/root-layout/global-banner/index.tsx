import { useBannerStore } from '@repo/stores/banner-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { getLocalStorageBannerKey } from '@repo/utils/local-storage';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

import { Banner } from '@/components/banner';
import { useUserStoreContext } from '@/stores/user-store';
import { getUtmPlan } from '@/utils/utm';

export const GlobalBanner = () => {
  const { enabled, name, allowedRoutes } = useRemoteConfigStoreContext(
    (state) => state.globalBanner
  );

  const user = useUserStoreContext((state) => state.user);

  const { toggleBanner } = useBannerStore();

  const { isUtmPlanBasic } = getUtmPlan();

  const pathname = usePathname();

  useEffect(() => {
    if (
      !localStorage.getItem(
        getLocalStorageBannerKey({
          banner: name,
          userId: user?.id,
        })
      )
    ) {
      toggleBanner(enabled);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isUtmPlanBasic) {
      toggleBanner(false);
    }
  }, [toggleBanner, isUtmPlanBasic]);

  if (
    !enabled ||
    !allowedRoutes.some((route) => pathname.includes(route)) ||
    isUtmPlanBasic
  )
    return null;

  return <Banner />;
};
