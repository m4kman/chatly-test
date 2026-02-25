import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useUtmModel } from '@/hooks/use-utm-model';

export const usePromptLayout = () => {
  const { currentModelInfo } = useChatConfigContext();

  const { isSubscriptionActive } = useUserSubscriptionInfo();

  const { isUtmModelFlow } = useUtmModel();

  return {
    showModelDashboard:
      currentModelInfo && isUtmModelFlow && !isSubscriptionActive,
    disclaimer: currentModelInfo?.disclaimer ?? '',
  };
};
