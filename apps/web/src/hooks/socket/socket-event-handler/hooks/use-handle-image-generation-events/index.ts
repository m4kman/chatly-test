'use client';

import type { GroupedAssetStatus } from '@/services/asset-services/asset-services.types';
import { zodParseSchema } from '@repo/utils/zod';

import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';
import {
  ImageGenErrorStatusSchema,
  ImageGenFinishedStatusSchema,
  ImageGenPendingStatusSchema,
} from '@/schemas/image-generation';
import { AssetSourceMap } from '@/types/image-generation';
import { transformImageGenMessageAssets } from '@/utils/asset';
import { createServiceErrorHandler } from '@/utils/error';

export const useHandleImageGenerationEvents = () => {
  const queryClient = useQueryClient();
  const { setLoading } = useImageGenContext();
  const { handleServiceError } = createServiceErrorHandler();

  const handleImageGenerationPendingEvent = useCallback(
    (dataObject: unknown) => {
      const generationData = zodParseSchema(
        ImageGenPendingStatusSchema,
        dataObject
      );

      queryClient.setQueryData<GroupedAssetStatus>(
        [generationData.chat_id, 'chat'],
        (prev = {}) => {
          const existingAssets = prev[generationData.message_id] || [];

          if (existingAssets.length) {
            return {
              ...prev,
              [generationData.message_id]: transformImageGenMessageAssets([
                ...existingAssets,
                generationData,
              ]),
            };
          }

          return {
            [generationData.message_id]: [generationData, ...existingAssets],
            ...prev,
          };
        }
      );
    },
    [queryClient]
  );

  const handleImageGenerationFinishedEvent = useCallback(
    (dataObject: unknown) => {
      const generationData = zodParseSchema(
        ImageGenFinishedStatusSchema,
        dataObject
      );

      queryClient.setQueryData<GroupedAssetStatus>(
        [generationData.chat_id, 'chat'],
        (prev = {}) => {
          const existingAssets = prev[generationData.message_id] || [];

          const updatedAssets = existingAssets.map((asset) =>
            asset.id === generationData.id ? generationData : asset
          );

          if (
            generationData.source_id === AssetSourceMap.BACKGROUND_REMOVE ||
            generationData.source_id === AssetSourceMap.IMAGE_UPSCALE
          ) {
            setLoading(false);
          }

          return {
            ...prev,
            [generationData.message_id]:
              transformImageGenMessageAssets(updatedAssets),
          };
        }
      );
    },
    [queryClient, setLoading]
  );

  const handleImageGenerationErrorEvent = useCallback(
    (dataObject: unknown) => {
      const generationData = zodParseSchema(
        ImageGenErrorStatusSchema,
        dataObject
      );

      handleServiceError(generationData.error);

      queryClient.setQueryData<GroupedAssetStatus>(
        [generationData.chat_id, 'chat'],
        (prev = {}) => {
          const existingAssets =
            prev[generationData.message_id].filter(
              (asset) => asset.id !== generationData.id
            ) || [];

          const updatedAssets = transformImageGenMessageAssets(existingAssets);

          setLoading(false);

          if (updatedAssets.length === 0) {
            const { [generationData.message_id]: x, ...rest } = prev;

            return rest;
          }

          return {
            ...prev,
            [generationData.message_id]: updatedAssets,
          };
        }
      );
    },
    [handleServiceError, queryClient, setLoading]
  );

  return {
    handleImageGenerationPendingEvent,
    handleImageGenerationFinishedEvent,
    handleImageGenerationErrorEvent,
  };
};
