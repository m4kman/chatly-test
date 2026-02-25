import { useBannerStore } from '@repo/stores/banner-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { getLocalStorageBannerKey } from '@repo/utils/local-storage';
import { useCallback, useEffect, useMemo } from 'react';
import { isAndroid, isIOS } from 'react-device-detect';

import { useShallow } from 'zustand/react/shallow';
import { useIsTablet } from '@/hooks/media-query';
import { useUserStoreContext } from '@/stores/user-store';

export const useMobileDownloadAppBanner = () => {
  const {
    toggleMobileBanner: toggleBanner,
    isMobileBannerVisible: isBannerVisibleInStore,
  } = useBannerStore();
  const { showMobileAppBannerRemoteFlag, link, urlScheme } =
    useRemoteConfigStoreContext(
      useShallow((state) => ({
        showMobileAppBannerRemoteFlag: state.showMobileAppBanner,
        link: state.mobileAppDownload.link,
        urlScheme: state.mobileAppDownload.urlScheme,
      }))
    );

  const showMobileAppBanner = useMemo(
    () =>
      showMobileAppBannerRemoteFlag &&
      ((isAndroid && !!link) || (isIOS && !!link)),
    [showMobileAppBannerRemoteFlag, link]
  );

  const user = useUserStoreContext((state) => state.user);
  const isTablet = useIsTablet();

  const userId = user?.id;
  const bannerKey = getLocalStorageBannerKey({
    banner: 'mobile-app-download-banner',
    userId,
  });

  const onButtonClick = useCallback(() => {
    if (!isAndroid && !isIOS) return;

    window.open(urlScheme, '_blank');

    setTimeout(() => window.open(link, '_blank'), 1500);
  }, [urlScheme, link]);

  const closeMobileBanner = useCallback(() => {
    localStorage.setItem(bannerKey, 'true');
    toggleBanner(false);
  }, [bannerKey, toggleBanner]);

  useEffect(() => {
    if (!localStorage.getItem(bannerKey) && !isTablet) {
      toggleBanner(showMobileAppBanner);
    }
  }, [bannerKey, isTablet, showMobileAppBanner, toggleBanner]);

  const shouldShowMobileAppBanner =
    isBannerVisibleInStore && showMobileAppBanner;

  return {
    shouldShowMobileAppBanner,
    onButtonClick,
    closeMobileBanner,
  };
};
