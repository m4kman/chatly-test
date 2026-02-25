import type { LastMessageProps } from './system-message/use-system-message.types';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';

import { useChatContext } from '@/contexts/chat-context';

/**
 * Hook to get props that should only be passed to the last message.
 * Combines scroll state (from props) with chat context values.
 *
 * IMPORTANT: This is the ONLY place that subscribes to frequently-changing
 * chat context values. The returned object is only passed to the last message,
 * preventing all other messages from re-rendering.
 */
export const useLastMessageProps = (
  stopScroll: () => void,
  escapedFromLock: boolean
): LastMessageProps => {
  const {
    loading,
    fileIncluded,
    isReasoning,
    messagesReasonedTimeMap,
    hasToolCallAfterToken: chatHasToolCallAfterToken,
    currentToolName: chatCurrentToolName,
  } = useChatContext();
  const {
    loading: isDocsChatLoading,
    hasToolCallAfterToken: docsHasToolCallAfterToken,
    currentToolName: docsCurrentToolName,
  } = useDocsChatContext();

  // Note: We intentionally don't useMemo here for the object itself because
  // the primitive values change frequently anyway, and the object is only
  // passed to the last message which needs to update when these change.
  return {
    loading: loading || isDocsChatLoading,
    fileIncluded,
    isReasoning,
    messagesReasonedTimeMap,
    // Use whichever context is actively streaming
    hasToolCallAfterToken:
      chatHasToolCallAfterToken || docsHasToolCallAfterToken,
    currentToolName: chatCurrentToolName || docsCurrentToolName,
    stopScroll,
    escapedFromLock,
  };
};
