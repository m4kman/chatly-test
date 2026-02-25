import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useChatContext } from '@/contexts/chat-context';
import { useIsDesktopSmall, useIsTablet } from '@/hooks/media-query';
import { useSourcesPanelStore } from '@/stores/sources-panel-store';

export const useSourcesDialog = () => {
  const { isOpen, close, messageId, toggle } = useSourcesPanelStore();
  const { sourcesMap } = useChatContext();
  const { isLandingPageChat } = useChatConfigContext();
  const isDesktopSmall = useIsDesktopSmall();
  const isTablet = useIsTablet();

  const isBetweenTabletAndDesktopSmall = isTablet && !isDesktopSmall;

  return {
    sources: sourcesMap[messageId],
    isOpen,
    close,
    toggle,
    showSourcesDialog: isLandingPageChat || isBetweenTabletAndDesktopSmall,
    isLandingPage: isLandingPageChat,
  };
};
