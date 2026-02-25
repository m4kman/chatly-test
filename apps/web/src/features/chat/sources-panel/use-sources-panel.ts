import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { useBannerStore } from '@repo/stores/banner-store';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

import { useSidebar } from '@/components/sidebar';
import { useChatContext } from '@/contexts/chat-context';
import { useIsDesktopSmall } from '@/hooks/media-query';
import { useSourcesPanelStore } from '@/stores/sources-panel-store';

export const useSourcesPanel = () => {
  const pathname = usePathname();
  const { sourcesMap, id } = useChatContext();
  const { isOpen, open, close, messageId } = useSourcesPanelStore();
  const { setOpen } = useSidebar();

  const isDesktopSmall = useIsDesktopSmall();

  const { isBannerVisible } = useBannerStore();

  useEffect(() => {
    close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (!isDesktopSmall && isOpen) {
      setOpen(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDesktopSmall, isOpen]);

  useEffect(() => {
    if (!pathname.includes(ABSOLUTE_ROUTES.CHAT)) {
      close();
    }
  }, [pathname, close]);

  return {
    isOpen,
    open,
    close,
    sources: sourcesMap[messageId] ?? [],
    isBannerVisible,
  };
};
