import { useBannerStore } from '@repo/stores/banner-store';
import { useIsClient } from 'usehooks-ts';

import { useSidebar } from '@/components/sidebar';
import {
  useIsDesktopSmall,
  useIsLaptop,
  useIsTablet,
} from '@/hooks/media-query';

import { useSourcesPanelStore } from '@/stores/sources-panel-store';
import { useUserStoreContext } from '@/stores/user-store';

export const useNavbar = () => {
  const user = useUserStoreContext((state) => state.user);
  const { isOpen: isSourcesPanelOpen, close: closeSourcesPanel } =
    useSourcesPanelStore();
  const isTablet = useIsTablet();
  const isLaptop = useIsLaptop();

  const isClient = useIsClient();

  const { toggleSidebar } = useSidebar();
  const { isBannerVisible, isMobileBannerVisible } = useBannerStore();

  const handleCollapseSidebar = () => {
    if (isTablet && !isLaptop && isSourcesPanelOpen) {
      closeSourcesPanel();
    }
    toggleSidebar();
  };

  const isDesktopSmall = useIsDesktopSmall();

  return {
    user,
    handleCollapseSidebar,
    isClient,
    isBannerVisible,
    isMobileBannerVisible: !isTablet && isMobileBannerVisible,
    isSourcesPanelOpen: isDesktopSmall && isSourcesPanelOpen,
    shouldShowUserProfile: user && !isTablet && isClient,
    shouldShowFeedbackDropdown: user && isClient,
  };
};
