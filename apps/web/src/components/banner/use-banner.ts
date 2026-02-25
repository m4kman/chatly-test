import { useBannerStore } from '@repo/stores/banner-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { getLocalStorageBannerKey } from '@repo/utils/local-storage';
import { useLayoutEffect } from 'react';

import { useUtmModel } from '@/hooks/use-utm-model';
import { useUserStoreContext } from '@/stores/user-store';

export const useBanner = () => {
  const { bgColor, text, textColor, name, tryNowLink, promotionText } =
    useRemoteConfigStoreContext((state) => state.globalBanner);

  const user = useUserStoreContext((state) => state.user);

  const { isBannerVisible, toggleBanner } = useBannerStore();

  const { isUtmModelFlow } = useUtmModel();

  const handleBannerButtonClick = () => {
    localStorage.setItem(
      getLocalStorageBannerKey({
        banner: name,
        userId: user?.id,
      }),
      'true'
    );
    toggleBanner(false);
  };

  useLayoutEffect(() => {
    if (isUtmModelFlow) {
      localStorage.setItem(
        getLocalStorageBannerKey({
          banner: name,
          userId: user?.id,
        }),
        'true'
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    isBannerVisible,
    bgColor,
    text,
    textColor,
    handleBannerButtonClick,
    tryNowLink,
    promotionText,
  };
};
