import type { MessagesMeta } from './use-image-gen.types';
import type { ImageGenFinishedStatus } from '@/schemas/image-generation';
import type {
  ImageGenBackgroundRemovePayload,
  ImageGenEditPayload,
  ImageGenMessage,
  ImageGenPromptIntentPayload,
  ImageGenPromptIntentResponse,
  ImageGenSystemMessageType,
  ImageGenUpscalePayload,
} from '@/types/image-generation';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';

import { MESSAGE_ROLES } from '@repo/constants/common';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useRef, useState } from 'react';

import { toast } from '@/components/toast';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import {
  getImageAgentRespond,
  getPromptIntent,
} from '@/services/agent-analyze-services';
import {
  generateBackgroundRemoval,
  generateEditImage,
  generateImage,
  generateUpscaleImage,
} from '@/services/image-gen-services';
import { ImageGenPromptIntent, ImageGenStatus } from '@/types/image-generation';
import { createServiceErrorHandler } from '@/utils/error';
import { useGetAssetStatus } from '../assets';
import { useInvalidateFreeUserQuota } from '../use-invalidate-free-user-quota';
import { UserQueryKeys } from '../user/user.types';
import { TOAST_MESSAGES } from './use-image-gen.constants';

export const useImageGen = ({ id }: { id: string }) => {
  const [messages, setMessages] = useState<ImageGenMessage[]>([]);
  const [messagesMeta, setMessagesMeta] = useState<MessagesMeta>({});
  const [currentIntent, setCurrentIntent] =
    useState<ImageGenPromptIntentResponse>();
  const queryClient = useQueryClient();
  const { invalidateFreeUserQuota } = useInvalidateFreeUserQuota();

  const { data: assets } = useGetAssetStatus({
    id,
    type: 'chat',
  });

  const defaults = useRemoteConfigStoreContext(
    (state) => state.globalConfig.imageGen.defaults
  );

  const { isSubscriptionActive } = useUserSubscriptionInfo();
  const openProModal = useDialogStore((state) => state.openDialog);

  const agentResponseRef = useRef(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  const { handleServiceError } = createServiceErrorHandler();

  const generateSystemResponse = useCallback(
    async (
      payload: ImageGenPromptIntentPayload,
      isDefaultModelSelected: boolean,
      count: string = '2',
      meta?: MessagesMeta
    ) => {
      try {
        setLoading(true);
        const intent = await getPromptIntent(payload, meta);

        if (intent) {
          sessionStorage.setItem(
            ANALYTICS_SESSION_STORAGE_KEYS.INTEN_CLASSIFICATION_STATUS,
            'true'
          );
        }

        const systemResponse: ImageGenSystemMessageType = {
          id: intent.message_id,
          role: 'assistant',
          content: intent.agent_response,
          intent: intent.intent as ImageGenPromptIntent,
        };

        setMessages((prev) => [...prev, systemResponse]);

        sessionStorage.setItem(
          ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_INTENT_MODEL,
          intent.model_to_use!
        );
        sessionStorage.setItem(
          ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_INTENT_PROMPT,
          intent.prompt_for_enhancer
        );

        const commonPayload = {
          prompt: intent.prompt_for_enhancer,
          style_id: intent.model_to_use!,
          message_id: intent.message_id,
          chat_id: id,
          signal: abortControllerRef.current?.signal,
          count,
          aspect_ratio: intent.aspect_ratio,
          enhancer_id: intent.plugin_to_use,
        };
        switch (intent.intent) {
          case ImageGenPromptIntent.CLARIFY:
            setLoading(false);
            break;

          case ImageGenPromptIntent.EDIT:
          case ImageGenPromptIntent.MULTI_IMAGE_EDIT: {
            if (!isSubscriptionActive) {
              openProModal(DialogName.PRO_MODAL);
              setLoading(false);
              return null;
            }

            let newStyleId: string | undefined;
            if (isDefaultModelSelected) {
              newStyleId = defaults.defaultEditModelStyleId;
            }

            const editPayload: ImageGenEditPayload = {
              ...commonPayload,
              style_id: newStyleId?.toString() ?? commonPayload.style_id,
              count: '1',
              image_url: [],
            };
            await Promise.all(
              intent.execution_groups.map((group) =>
                generateEditImage({
                  ...editPayload,
                  image_url: group.map((asset) =>
                    asset.replace(/\/variation\/(.+?)\/384$/, '/processed/$1')
                  ),
                })
              )
            );
            sessionStorage.setItem(
              ANALYTICS_SESSION_STORAGE_KEYS.FAL_API_GENERATION_STATUS,
              'true'
            );
            break;
          }
          case ImageGenPromptIntent.CREATE: {
            await generateImage(commonPayload);
            sessionStorage.setItem(
              ANALYTICS_SESSION_STORAGE_KEYS.FAL_API_GENERATION_STATUS,
              'true'
            );
            break;
          }

          default:
            toast.error('Unknown intent type');
            break;
        }

        queryClient.invalidateQueries({
          queryKey: [UserQueryKeys.GET_CREDITS],
        });
        invalidateFreeUserQuota();

        setCurrentIntent(intent);
        agentResponseRef.current = true;

        return {
          intent_type: intent.intent,
        };
      } catch (e) {
        sessionStorage.setItem(
          ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_ERROR,
          e instanceof Error ? e.message : 'Unknown error'
        );
        handleServiceError(e);
        setLoading(false);
        return null;
      }
    },
    [
      id,
      queryClient,
      invalidateFreeUserQuota,
      handleServiceError,
      openProModal,
      isSubscriptionActive,
      defaults,
    ]
  );

  const removeAssetBackground = useCallback(
    async (asset: ImageGenFinishedStatus) => {
      setLoading(true);
      try {
        const payload: ImageGenBackgroundRemovePayload = {
          image: asset.url.generation[0],
          chatId: id,
          messageId: asset.message_id,
          baseId: asset.id,
        };

        const response = await generateBackgroundRemoval(payload);

        await queryClient.invalidateQueries({
          queryKey: [UserQueryKeys.GET_CREDITS],
        });
        invalidateFreeUserQuota();
        return response[0].id;
      } catch (e) {
        sessionStorage.setItem(
          ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_ERROR,
          e instanceof Error ? e.message : 'Unknown error'
        );
        handleServiceError(e);
        setLoading(false);
        return null;
      }
    },
    [id, queryClient, handleServiceError, invalidateFreeUserQuota]
  );

  const upscaleAsset = useCallback(
    async (asset: ImageGenFinishedStatus) => {
      setLoading(true);

      try {
        const payload: ImageGenUpscalePayload = {
          image: asset.url.variation.find((url) => url.endsWith('/640'))!,
          chatId: id,
          messageId: asset.message_id,
          baseId: asset.id,
        };

        const response = await generateUpscaleImage(payload);

        await queryClient.invalidateQueries({
          queryKey: [UserQueryKeys.GET_CREDITS],
        });
        invalidateFreeUserQuota();

        return response[0].id;
      } catch (e) {
        sessionStorage.setItem(
          ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_ERROR,
          e instanceof Error ? e.message : 'Unknown error'
        );
        handleServiceError(e);
        setLoading(false);
        return null;
      }
    },
    [id, queryClient, handleServiceError, invalidateFreeUserQuota]
  );

  const resetImageGenChat = () => {
    setError(null);
    setMessages([]);
    setLoading(false);
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  };

  const getImageGenCount = useCallback(
    (mediaTokens: number | undefined, creditsToDeduct: number) => {
      if (mediaTokens === undefined || mediaTokens >= creditsToDeduct * 2) {
        return '2';
      }

      return '1';
    },
    []
  );

  useEffect(() => {
    if (!currentIntent || !assets || !agentResponseRef.current) return;

    const messageAssets = assets[currentIntent.message_id] ?? [];

    if (!messageAssets.length) return;

    const isAssetFinished = messageAssets.every(
      (asset) => asset.message === ImageGenStatus.FINISHED
    );

    (async () => {
      if (isAssetFinished) {
        const agentResponse = await getImageAgentRespond({
          chat_id: id,
          intent: currentIntent.intent,
          prompt: currentIntent.prompt_for_enhancer,
        });
        if (currentIntent.intent !== ImageGenPromptIntent.CLARIFY) {
          toast.success(TOAST_MESSAGES[currentIntent.intent], {
            crossable: true,
          });
        }

        setMessages((prev) => [
          ...prev,
          {
            id: agentResponse.message_id,
            role: MESSAGE_ROLES.ASSISTANT,
            content: agentResponse.agent_response,
            intent: currentIntent.intent as ImageGenPromptIntent,
          },
        ]);
        agentResponseRef.current = false;
        setLoading(false);
      }
    })();
  }, [currentIntent, id, assets, messages]);

  return {
    loading,
    error,
    currentIntent,
    resetImageGenChat,
    messages,
    setMessages,
    generateSystemResponse,
    messagesMeta,
    setMessagesMeta,
    removeAssetBackground,
    upscaleAsset,
    setLoading,
    getImageGenCount,
  };
};
