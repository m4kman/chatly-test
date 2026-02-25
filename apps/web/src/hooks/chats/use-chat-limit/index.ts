import { APIEndpointsEnum } from '@/constants/api-constants';
import { CHAT_ERROR_MESSAGES } from '@/constants/chat-errors';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { usePromptLimits } from '@/hooks/use-prompt-limits';

interface UseChatLimitParams {
  error: string | null;
  loading: boolean;
}

export const useChatLimit = ({ error, loading }: UseChatLimitParams) => {
  const { isLandingPageChat } = useChatConfigContext();
  const { hasReachedLimit } = usePromptLimits();

  const hasConsumedCredits = hasReachedLimit(
    APIEndpointsEnum.AGENT_COMPLETIONS
  );

  const showChatLimitMessage = isLandingPageChat
    ? !loading && error === CHAT_ERROR_MESSAGES.FREE_CHAT_LIMIT
    : !loading && !!hasConsumedCredits;

  return { showChatLimitMessage };
};
