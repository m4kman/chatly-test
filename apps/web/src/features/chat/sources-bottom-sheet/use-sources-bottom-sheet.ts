import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useChatContext } from '@/contexts/chat-context';
import { useIsTablet } from '@/hooks/media-query';
import { useSourcesPanelStore } from '@/stores/sources-panel-store';

export const useSourcesBottomSheet = () => {
  const { isOpen, close, messageId, toggle } = useSourcesPanelStore();
  const { sourcesMap } = useChatContext();
  const { isLandingPageChat } = useChatConfigContext();
  const isTablet = useIsTablet();

  return {
    sources: sourcesMap[messageId],
    isOpen,
    close,
    toggle,
    showSourcesBottomSheet: !isLandingPageChat && !isTablet,
  };
};
