import type {
  AssetStatusResponse,
  AssetStatusReturnType,
  ChangeImageGenChatTitle,
  DeleteImageGenChatResponse,
  GenerateChatTitleParams,
  GenerateChatTitleResponse,
  GetAssetStatusParams,
  PinImageGenChatParams,
  PinImageGenChatResponse,
} from './asset-services.types';

import type {
  ImageGenHistoryItem,
  ImageGenMessageItem,
} from '@/types/image-generation';
import { baseAPIClient } from '@/libs/api-clients/base-client';

import { transformImageGenChatAssets } from '@/utils/asset';

export const getAssetStatus: {
  <T extends keyof AssetStatusReturnType>(
    params: GetAssetStatusParams<T>
  ): Promise<AssetStatusReturnType[T]>;
} = async <T extends keyof AssetStatusReturnType>({
  id,
  type,
}: GetAssetStatusParams<T>): Promise<AssetStatusReturnType[T]> => {
  const assetType = `${type}_id`;
  const queryParams = new URLSearchParams({ [assetType]: id });

  const { data } = await baseAPIClient.get<AssetStatusResponse[]>(
    `/asset/status?${queryParams.toString()}`,
    {},
    { throwOnError: true }
  );

  if (type === 'message') {
    return data as AssetStatusReturnType[T];
  }

  if (type === 'asset') {
    return data as AssetStatusReturnType[T];
  }

  return transformImageGenChatAssets(data) as AssetStatusReturnType[T];
};

export const getImageGenHistory = async () => {
  const { data } = await baseAPIClient.get<ImageGenHistoryItem[]>(
    '/asset/chat',
    {},
    { throwOnError: true }
  );

  return data;
};

export const deleteImageGenChat = async (chatId: string) => {
  const { data } = await baseAPIClient.delete<DeleteImageGenChatResponse>(
    `/asset/chat/${chatId}`,
    {},
    { throwOnError: true }
  );
  return data;
};

export const getImageGenMessages = async (chatId: string) => {
  const { data } = await baseAPIClient.get<ImageGenMessageItem[]>(
    `/asset/chat/${chatId}/message`,
    {},
    { throwOnError: true }
  );

  return data;
};

export const pinImageGenChat = async ({
  chatId,
  pinned,
}: PinImageGenChatParams) => {
  const formData = new FormData();
  formData.append('pinned', pinned ? 'true' : 'false');
  const { data } = await baseAPIClient.patch<PinImageGenChatResponse>(
    `/asset/chat/${chatId}/pin`,
    { body: formData },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const changeImageGenChatTitle = async ({
  chat_id,
  title,
}: ChangeImageGenChatTitle) => {
  const formData = new FormData();
  formData.append('chat_id', chat_id);
  formData.append('title', title);

  const { data } = await baseAPIClient.patch<ChangeImageGenChatTitle>(
    `/asset/chat/title`,
    { body: formData },
    { throwOnError: true }
  );

  return data;
};

export const generateChatTitle = async (payload: GenerateChatTitleParams) => {
  const body = new FormData();
  body.append('data', JSON.stringify(payload));

  const { data } = await baseAPIClient.post<GenerateChatTitleResponse>(
    `/asset/chat/title`,
    { body },
    { throwOnError: true }
  );

  return data;
};
