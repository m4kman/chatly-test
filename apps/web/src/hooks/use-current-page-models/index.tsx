import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { getCurrentFeature } from '@repo/utils/url';
import { usePathname } from 'next/navigation';

import { useMemo } from 'react';
import { useShallow } from 'zustand/shallow';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useImageGenConfigContext } from '@/contexts/image-generation/image-gen-config-context';

import { useUtmModel } from '../use-utm-model';

export const useCurrentPageModels = () => {
  const { models: chatModels, imageGenModels } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      models: state.models,
      imageGenModels: state.imageGenModels,
    }))
  );

  const { isUtmModelFlow } = useUtmModel();

  const { currentModelInfo: currentChatModelInfo } = useChatConfigContext();
  const { currentImageGenModel } = useImageGenConfigContext();

  const pathname = usePathname();

  const feature = getCurrentFeature(pathname);

  const { models, currentModelInfo } = useMemo(() => {
    if (pathname?.startsWith(ABSOLUTE_ROUTES.IMAGE))
      return {
        models: isUtmModelFlow
          ? imageGenModels.filter((model) => model.hasCustomDashboard)
          : imageGenModels,
        currentModelInfo: currentImageGenModel,
      };

    return { models: chatModels, currentModelInfo: currentChatModelInfo };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    chatModels,
    imageGenModels,
    pathname,
    currentChatModelInfo,
    currentImageGenModel,
    isUtmModelFlow,
    pathname,
  ]);

  return {
    currentPageModels: models,
    chatModels,
    imageGenModels,
    currentModelInfo,
    feature,
  };
};
