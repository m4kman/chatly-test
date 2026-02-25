import { clientEnv } from '@repo/env/client';
import { useBannerStore } from '@repo/stores/banner-store';
import { useCaptchaStore } from '@repo/stores/captcha-store';

import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useEffect } from 'react';
import { useSidebar } from '@/components/sidebar';
import { useIsDesktopSmall } from '@/hooks/media-query';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useSourcesPanelStore } from '@/stores/sources-panel-store';
import { useUserStoreContext } from '@/stores/user-store';

export const useSidebarLayout = () => {
  const { open, setOpen } = useSidebar();
  const { isOpen: openSourcesPanel } = useSourcesPanelStore();

  const isDesktopSmall = useIsDesktopSmall();
  const { isBannerVisible } = useBannerStore();

  const user = useUserStoreContext((state) => state.user);
  const showTurnstile = useCaptchaStore((state) => state.showTurnstile);

  const { iosLink, androidLink } = useRemoteConfigStoreContext(
    (state) => state.mobileAppDownload
  );

  const { isSubscriptionActive } = useUserSubscriptionInfo();

  useEffect(() => {
    if (!user || (user && !isSubscriptionActive)) {
      setOpen(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    isOpen: open,
    isSourcesPanelOpen: isDesktopSmall && openSourcesPanel,
    isBannerVisible,
    iosLink,
    androidLink,
    showTurnstile:
      showTurnstile && !user && clientEnv.NEXT_PUBLIC_IS_PRODUCTION_DEPLOYMENT,
  };
};
