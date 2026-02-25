import type { Model, ModelCategory } from '@repo/types/remote-config';

import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useMemo } from 'react';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useProItem } from '@/hooks/use-pro-item';

export const useChatModelSelectionItemsList = (
  searchText: string,
  selectedProvider: string | null
) => {
  const { currentModelInfo } = useChatConfigContext();
  const { checkProAccessRequirement } = useProItem();
  const models = useRemoteConfigStoreContext((state) => state.models);

  const modelsByCategory = useMemo(() => {
    return models.reduce(
      (acc, model) => {
        acc[model.category] = [...(acc[model.category] ?? []), model];
        return acc;
      },
      {} as Record<ModelCategory, Model[]>
    );
  }, [models]);

  const filteredModels = useMemo((): Record<ModelCategory, Model[]> => {
    const lowerCaseSearchText = searchText?.trim().toLowerCase();
    return Object.fromEntries(
      Object.entries(modelsByCategory)
        .map(([category, categoryModels]) => [
          category,
          categoryModels.filter((model) => {
            const matchesSearch =
              model.name.toLowerCase().includes(lowerCaseSearchText) ||
              model.provider.toLowerCase().includes(lowerCaseSearchText);
            const matchesProvider = selectedProvider
              ? model.provider === selectedProvider
              : true;
            return matchesSearch && matchesProvider;
          }),
        ])
        .filter(([, categoryModels]) => categoryModels.length > 0)
    ) as Record<ModelCategory, Model[]>;
  }, [modelsByCategory, searchText, selectedProvider]);

  const shouldShowModels = useMemo(() => {
    return Object.values(filteredModels).some(
      (categoryModels) => categoryModels.length > 0
    );
  }, [filteredModels]);

  return {
    currentModelInfo,
    filteredModels,
    checkProAccessRequirement,
    shouldShowModels,
  };
};
