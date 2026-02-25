import { useMemo } from 'react';

import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useCurrentPageModels } from '@/hooks/use-current-page-models';
import { useProItem } from '@/hooks/use-pro-item';

export const useImageGenModelSelectionItemsList = (searchText: string) => {
  const { currentModelInfo } = useChatConfigContext();
  const { checkProAccessRequirement } = useProItem();
  const { imageGenModels } = useCurrentPageModels();

  const filteredModels = useMemo(() => {
    const lowerCaseSearchText = searchText?.trim().toLowerCase();
    return imageGenModels.filter((model) =>
      model.name.toLowerCase().includes(lowerCaseSearchText)
    );
  }, [imageGenModels, searchText]);

  return {
    currentModelInfo,
    models: filteredModels,
    checkProAccessRequirement,
    shouldShowModels: filteredModels.length > 0,
  };
};
