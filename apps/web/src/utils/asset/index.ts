import type {
  AssetStatusResponse,
  AssetStatusReturnType,
  GroupedAssetStatus,
} from '@/services/asset-services/asset-services.types';
import { ImageGenStatus } from '@/types/image-generation';

export const groupImageGenChatAssets = (
  data: AssetStatusResponse[]
): GroupedAssetStatus => {
  const groupedAssets: AssetStatusReturnType['chat'] = {};

  data.forEach((asset) => {
    if (asset.message === ImageGenStatus.ERROR) return;

    if (asset.message_id in groupedAssets) {
      groupedAssets[asset.message_id].push(asset);
      return;
    }

    groupedAssets[asset.message_id] = [asset];
  });

  return groupedAssets;
};

export const transformImageGenMessageAssets = (
  messageAssets: AssetStatusReturnType['message']
) => {
  if (messageAssets.length <= 2) return messageAssets;

  const assetsWithBaseIds = new Set(
    messageAssets.map((a) => a.base_asset_id).filter(Boolean)
  );

  if (assetsWithBaseIds.size === 0) {
    return messageAssets;
  }

  const finalFinished = messageAssets.filter(
    (a) => !assetsWithBaseIds.has(a.id)
  );

  return finalFinished;
};

export const transformImageGenChatAssets = (data: AssetStatusResponse[]) => {
  const groupedAssets = groupImageGenChatAssets(data);

  Object.entries(groupedAssets).forEach(([messageId, assets]) => {
    groupedAssets[messageId] = transformImageGenMessageAssets(assets);
  });

  return groupedAssets;
};
