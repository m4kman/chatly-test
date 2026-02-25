import { useIsClient } from 'usehooks-ts';

import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useIsTablet } from '@/hooks/media-query';
import { useProItem } from '@/hooks/use-pro-item';

export const useModel = (param: string) => {
  const isTablet = useIsTablet();
  const isClient = useIsClient();
  const { setCurrentModel, getModelInfoByName, defaultModel } =
    useChatConfigContext();
  const { checkProAccessRequirement } = useProItem();
  const currentModel = getModelInfoByName(param);

  const handleModelClick = () => {
    if (
      currentModel &&
      checkProAccessRequirement({
        isPro: currentModel.isPro,
        isModelSelection: true,
      })
    ) {
      setCurrentModel(defaultModel.name);
    } else setCurrentModel(param);
  };

  return {
    currentModel,
    isClient,
    isTablet,
    handleModelClick,
  };
};
