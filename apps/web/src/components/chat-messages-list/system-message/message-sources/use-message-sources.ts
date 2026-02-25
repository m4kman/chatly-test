import type { MessageSourcesProps } from './use-message-sources.types';

import { useCallback, useMemo } from 'react';

import { useSourcesPanelStore } from '@/stores/sources-panel-store';

export const useMessageSources = ({
  sources,
  messageId,
}: MessageSourcesProps) => {
  const { setMessageId, toggle } = useSourcesPanelStore();
  const shouldShowSources = useMemo(() => sources.length > 0, [sources.length]);
  const additionalSourcesCount = useMemo(
    () => sources.length - 3,
    [sources.length]
  );

  const handleSourcesClick = useCallback(() => {
    setMessageId(messageId);
    toggle();
  }, [messageId, setMessageId, toggle]);

  return {
    shouldShowSources,
    additionalSourcesCount,
    handleSourcesClick,
  };
};
