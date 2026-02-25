import type { UseQueryResult } from '@tanstack/react-query';
import type {
  AssetStatusReturnType,
  GenerateChatTitleParams,
  GetAssetStatusParams,
} from '@/services/asset-services/asset-services.types';
import { FeatureList } from '@repo/constants/features';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { getCurrentFeature } from '@repo/utils/url';
import { useMutation, useQuery } from '@tanstack/react-query';

import { usePathname } from 'next/navigation';
import {
  deleteImageGenChat,
  generateChatTitle,
  getAssetStatus,
  getImageGenHistory,
  getImageGenMessages,
} from '@/services/asset-services';
import { useUserStoreContext } from '@/stores/user-store';

export enum AssetQueryKeysEnum {
  GET_IMAGE_GEN_HISTORY = 'get-image-gen-history',
}

export const useGetAssetStatus = <
  T extends keyof AssetStatusReturnType = 'chat',
>({
  id,
  type = 'chat' as T,
}: GetAssetStatusParams<T>): UseQueryResult<AssetStatusReturnType[T]> => {
  const user = useUserStoreContext((state) => state.user);

  const pathname = usePathname();
  const currentFeature = getCurrentFeature(pathname);

  return useQuery({
    queryKey: [id, type],
    queryFn: () => getAssetStatus({ id, type }),
    enabled: !!user && !!id && currentFeature === FeatureList.IMAGE_GENERATION,
    staleTime: Infinity,
  });
};

export const useGetImageGenHistory = () => {
  const user = useUserStoreContext((state) => state.user);

  return useQuery({
    queryKey: [AssetQueryKeysEnum.GET_IMAGE_GEN_HISTORY],
    queryFn: () => getImageGenHistory(),
    enabled: !!user,
  });
};

export const useDeleteImageGenChat = () => {
  const isHistoryActive = useRemoteConfigStoreContext(
    (state) => state.isHistoryActive
  );

  const deleteImageGenChatMutation = useMutation({
    mutationFn: async (chatId: string) => {
      if (isHistoryActive) {
        return deleteImageGenChat(chatId);
      }
      return Promise.reject(new Error('History is not active'));
    },
  });

  return deleteImageGenChatMutation;
};

export const useGetImageGenMessages = (chatId: string) => {
  const user = useUserStoreContext((state) => state.user);

  return useQuery({
    queryKey: [chatId],
    queryFn: () => getImageGenMessages(chatId),
    enabled: !!user,
  });
};

export const useGenerateChatTitle = () => {
  const isHistoryActive = useRemoteConfigStoreContext(
    (state) => state.isHistoryActive
  );

  const generateChatTitleMutation = useMutation({
    mutationFn: async (payload: GenerateChatTitleParams) => {
      if (isHistoryActive) {
        return generateChatTitle(payload);
      }
      return Promise.reject(new Error('History is not active'));
    },
  });

  return generateChatTitleMutation;
};
