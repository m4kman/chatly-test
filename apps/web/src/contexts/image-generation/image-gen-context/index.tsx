'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import type {
  ImageGenContextState,
  SendImageBatchMessageParams,
} from './image-gen-context.types';
import type { ImageGenFinishedStatus } from '@/schemas/image-generation';

import type { ChatFileContent } from '@/types/chat';
import type {
  ImageGenPromptIntentPayload,
  ImageGenUserMessageType,
} from '@/types/image-generation';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { AUTH_TRIGGERS } from '@repo/constants/analytic-events/auth-triggers';
import { PageName } from '@repo/constants/analytic-events/page-name';
import { ProcessingStatus } from '@repo/constants/analytic-events/processing-status';
import {
  ANALYTICS_SESSION_STORAGE_KEYS,
  SUBSCRIPTION_SESSION_STORAGE_KEYS,
} from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_TRIGGERS } from '@repo/constants/analytic-events/subscription-popup-trigger';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { IMAGE_GEN_METADATA } from '@repo/constants/metadata';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { clientEnv } from '@repo/env/client';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { generateId } from '@repo/utils/generate-id';
import { getURLWithParams } from '@repo/utils/url';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { useParams, useRouter } from 'next/navigation';
import { useQueryState } from 'nuqs';
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useShallow } from 'zustand/shallow';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import {
  IMAGE_GEN_SEARCH_PARAMS,
  IMAGE_GENERATION_CONTEXT_VALUE,
} from '@/constants/image-generation';
import { useChatHistoryContext } from '@/contexts/chat-history-context';
import { useHistoryContext } from '@/contexts/history-context';
import { useGenerateChatTitle, useGetAssetStatus } from '@/hooks/assets';
import { useUpdateServiceFeedbackState } from '@/hooks/service-feedback';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useDynamicMetadata } from '@/hooks/use-dynamic-metadata';
import { useImageGen } from '@/hooks/use-image-gen';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';
import { useUtmModel } from '@/hooks/use-utm-model';
import { getImageGenMessages } from '@/services/asset-services';
import { useUserStoreContext } from '@/stores/user-store';
import { ImageGenStatus } from '@/types/image-generation';

import { createModelNameForEvent } from '@/utils/analytic-events/model';
import { isChatInHistory } from '@/utils/history';
import { useImageGenConfigContext } from '../image-gen-config-context';
import { parseImageGenMessages } from './image-gen-cotext.utils';

const ImageGenContext = createContext<ImageGenContextState | undefined>(
  undefined
);

export const ImageGenProvider: FC<PropsWithChildren> = ({ children }) => {
  const router = useRouter();
  const [assetId, setAssetId] = useQueryState('id');
  const [isChatHistory, setIsChatHistory] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const { isDialogOpen, closeDialog, openDialog } = useDialogStore(
    useShallow((state) => ({
      isDialogOpen: state.isDialogOpen,
      closeDialog: state.closeDialog,
      openDialog: state.openDialog,
    }))
  );
  const isFullViewOpen = useMemo(() => {
    return isDialogOpen(DialogName.FULL_VIEW_IMAGE_DIALOG);
  }, [isDialogOpen]);
  const closeFullView = useCallback(
    () => closeDialog(DialogName.FULL_VIEW_IMAGE_DIALOG),
    [closeDialog]
  );
  const openImageGenLimitModal = useCallback(
    () => openDialog(DialogName.DAILY_LIMIT),
    [openDialog]
  );
  const formRef = useRef<HTMLDivElement>(null);

  const { isUtmModelFlow, fullUtmModel } = useUtmModel();

  const { aggregator } = useAnalyticsContext();
  const {
    userAccountStatus,
    userPlanPeriod,
    email,
    userId,
    slug,
    userPlan,
    source,
  } = useUserAnalyticsInfo();

  const user = useUserStoreContext((state) => state.user);
  const {
    currentImageGenMessageId,
    currentImageGenModel,
    autoModel,
    currentAspectRatio,
    setCurrentImageGenMessageId,
    getModelNameByStyleIdForAnalytics,
  } = useImageGenConfigContext();

  const { getCreditsLeft } = usePromptLimits();

  const imageTokensLeft = getCreditsLeft();

  const imageGenModels = useRemoteConfigStoreContext(
    (state) => state.imageGenModels
  );

  const leastCreditCount = useMemo(() => {
    return Math.min(...imageGenModels.map((model) => model.creditCount)) * 2;
  }, [imageGenModels]);

  const params = useParams();
  const chatId = useMemo(
    () => params?.id?.toString() ?? generateId(),
    [params.id]
  );

  const { data: chatAssets } = useGetAssetStatus({ id: chatId, type: 'chat' });

  const generateChatTitle = useGenerateChatTitle();

  const {
    messages,
    messagesMeta,
    setMessages,
    setMessagesMeta,
    loading,
    setLoading,
    resetImageGenChat,
    generateSystemResponse,
    removeAssetBackground,
    upscaleAsset: upscaleImage,
    currentIntent,
    getImageGenCount,
  } = useImageGen({
    id: chatId,
  });

  const { deviceType } = useHistoryContext();

  const isHistoryActive = useRemoteConfigStoreContext(
    (state) => state.isHistoryActive
  );

  const { chatHistory, syncUnifiedChatHistory } = useChatHistoryContext();

  const { setCarryForward } = useCarryForward();
  const updateServiceFeedbackState = useUpdateServiceFeedbackState();

  const isHistoryChat = useMemo(
    () => isChatInHistory({ chatId, chatHistory }),
    [chatId, chatHistory]
  );

  useDynamicMetadata({
    feature: FeatureList.IMAGE_GENERATION,
    title: isHistoryChat?.title ?? IMAGE_GEN_METADATA.title,
    description: IMAGE_GEN_METADATA.description,
  });

  const registerScrollContainer = useCallback((ref: HTMLDivElement | null) => {
    scrollContainerRef.current = ref;
  }, []);

  const logAnalytics = useCallback(
    ({
      userModelSelection,
      aspectRatio,
      uploadedImagesCount,
      isUpscale,
      isRemoveBg,
      messageId = currentImageGenMessageId,
      userPromptText,
      intentType = '',
    }: {
      userModelSelection: string;
      aspectRatio: string;
      uploadedImagesCount: number;
      isUpscale: boolean;
      isRemoveBg: boolean;
      userPromptText?: string;
      messageId?: string;
      intentType?: string;
    }) => {
      const preset = sessionStorage.getItem(
        ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_PRESET_USED
      );
      sessionStorage.removeItem(
        ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_PRESET_USED
      );

      const inspiration = sessionStorage.getItem(
        ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_INSPIRATION_USED
      );
      sessionStorage.removeItem(
        ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_INSPIRATION_USED
      );

      const intentModel = getModelNameByStyleIdForAnalytics(
        sessionStorage.getItem(
          ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_INTENT_MODEL
        ) ?? ''
      );

      const extendedIntentModel =
        userModelSelection === autoModel?.name
          ? `${userModelSelection}_${intentModel}`
          : intentModel;

      const userModelSelectionName =
        createModelNameForEvent(extendedIntentModel);

      sessionStorage.removeItem(
        ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_INTENT_MODEL
      );

      const intentPrompt = sessionStorage.getItem(
        ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_INTENT_PROMPT
      );
      sessionStorage.removeItem(
        ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_INTENT_PROMPT
      );

      const intentClassificationStatus =
        sessionStorage.getItem(
          ANALYTICS_SESSION_STORAGE_KEYS.INTEN_CLASSIFICATION_STATUS
        ) === 'true';
      sessionStorage.removeItem(
        ANALYTICS_SESSION_STORAGE_KEYS.INTEN_CLASSIFICATION_STATUS
      );

      const falApiGenerationStatus =
        sessionStorage.getItem(
          ANALYTICS_SESSION_STORAGE_KEYS.FAL_API_GENERATION_STATUS
        ) === 'true';
      sessionStorage.removeItem(
        ANALYTICS_SESSION_STORAGE_KEYS.FAL_API_GENERATION_STATUS
      );

      const promptEnhancedStatus =
        sessionStorage.getItem(
          ANALYTICS_SESSION_STORAGE_KEYS.PROMPT_ENHANCED_STATUS
        ) === 'true';
      sessionStorage.removeItem(
        ANALYTICS_SESSION_STORAGE_KEYS.PROMPT_ENHANCED_STATUS
      );

      const imageGenerationError = sessionStorage.getItem(
        ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_ERROR
      );
      sessionStorage.removeItem(
        ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_ERROR
      );

      aggregator.log(
        ANALYTIC_EVENTS.image_generation_v2.withProperties({
          user_prompt_text: userPromptText ?? undefined,
          enhanced_prompt_text: intentPrompt ?? undefined,
          model: createModelNameForEvent(intentModel) ?? undefined,
          user_model_selection: userModelSelectionName,
          aspect_ratio: aspectRatio,
          processing_status: imageGenerationError
            ? ProcessingStatus.FAILURE
            : ProcessingStatus.SUCCESS,
          processing_error: imageGenerationError ?? undefined,
          intent_classification_status: intentClassificationStatus,
          fal_api_generation: falApiGenerationStatus,
          prompt_enhanced: promptEnhancedStatus,
          ref_images_uploaded_count: uploadedImagesCount,
          upload_used: !!uploadedImagesCount,
          inspiration_used: !!inspiration,
          inspiration_category: inspiration ?? undefined,
          fullview_remove_bg: isRemoveBg,
          fullview_upscale: isUpscale,
          chat_id: chatId,
          message_id: messageId,
          email,
          user_id: userId,
          user_account_status: userAccountStatus,
          user_plan_period: userPlanPeriod,
          preset_used: !!preset,
          preset_category: preset ?? undefined,
          page_name: PageName.IMAGE_GENERATION,
          source,
          slug,
          user_plan: userPlan,
          tokens_remaining: imageTokensLeft,
          device: deviceType,
          intent_type: intentType,
          ...extractUtmParamsFromCookies(),
        })
      );
    },
    [
      currentImageGenMessageId,
      getModelNameByStyleIdForAnalytics,
      aggregator,
      autoModel?.name,
      chatId,
      email,
      userId,
      userAccountStatus,
      userPlanPeriod,
      source,
      slug,
      userPlan,
      imageTokensLeft,
      deviceType,
    ]
  );

  const getLastGeneratedImages = useCallback(() => {
    let count = 2;
    const generatedImages: string[] = [];
    Object.values(chatAssets ?? {}).forEach((allAssets) => {
      allAssets.forEach((asset) => {
        if (count === 0) return;
        if (asset.message === ImageGenStatus.FINISHED) {
          count -= 1;
          generatedImages.push(asset.url.variation[4]);
        }
      });
    });

    return generatedImages;
  }, [chatAssets]);

  const getMessagesForContext = useCallback(() => {
    if (messages.length < IMAGE_GENERATION_CONTEXT_VALUE) {
      return messages;
    }

    return messages.slice(-IMAGE_GENERATION_CONTEXT_VALUE);
  }, [messages]);

  const sendImageBatchMessage = useCallback(
    async ({
      prompt,
      files = [],
      model,
      aspectRatio,
    }: SendImageBatchMessageParams) => {
      const selectedModel = model ?? currentImageGenModel;
      const selectedAspectRatio = aspectRatio ?? currentAspectRatio;
      setIsChatHistory(false);
      if (!user) {
        sessionStorage.setItem(
          ANALYTICS_SESSION_STORAGE_KEYS.AUTH_TRIGGER,
          AUTH_TRIGGERS.IMAGE_GENERATION
        );

        const redirectURL = new URL(
          ABSOLUTE_ROUTES.IMAGE,
          window.location.origin
        );

        setCarryForward({
          prompt,
          files,
          feature: FeatureList.IMAGE_GENERATION,
        });

        // Get all current search params and set them on the redirect URL
        const currentSearchParams = new URLSearchParams(window.location.search);
        currentSearchParams.forEach((value, key) => {
          redirectURL.searchParams.set(key, value);
        });

        redirectURL.searchParams.set(
          IMAGE_GEN_SEARCH_PARAMS.MODEL,
          `${selectedModel.styleId}`
        );

        redirectURL.searchParams.set(
          SEARCH_PARAM_KEYS.SHOULD_CARRY_FORWARD,
          'true'
        );
        redirectURL.searchParams.set(
          IMAGE_GEN_SEARCH_PARAMS.ASPECT_RATIO,
          `${currentAspectRatio.value}`
        );

        router.push(
          getURLWithParams(ABSOLUTE_ROUTES.AUTH, {
            [SEARCH_PARAM_KEYS.REDIRECT]: redirectURL.href,
          })
        );
        return;
      }

      const messageId = generateId();
      const editImageInLocalStorage = localStorage.getItem(
        LOCAL_STORAGE_KEYS.IMAGE_GEN_EDIT_IMAGE_IN_CHAT
      );

      let editWithChatImage = '';

      if (assetId || editImageInLocalStorage) {
        editWithChatImage = assetId
          ? `${clientEnv.NEXT_PUBLIC_ASSET_CDN}/variation/${assetId}/384`
          : editImageInLocalStorage!;
      }

      if (editWithChatImage) {
        setMessagesMeta((prev) => ({
          ...prev,
          [messageId]: {
            image: editWithChatImage,
          },
        }));

        localStorage.removeItem(
          LOCAL_STORAGE_KEYS.IMAGE_GEN_EDIT_IMAGE_IN_CHAT
        );
        if (isFullViewOpen) {
          setAssetId(null);
          closeFullView();
        }
      }

      const inputImages = files.map((file) => file.file_url.url);

      const userMessage: ImageGenUserMessageType = {
        id: messageId,
        role: 'user',
        content: prompt,
        input_images: inputImages,
      };

      const contextMessages = getMessagesForContext();

      const updatedMessages = [...contextMessages, userMessage];

      const lastGeneratedImages = editWithChatImage
        ? [editWithChatImage]
        : getLastGeneratedImages();

      setMessages((prev) => [...prev, userMessage]);

      const intentPayload: ImageGenPromptIntentPayload = {
        chat_id: chatId,
        messages: updatedMessages,
        last_generated_images: lastGeneratedImages,
        aspect_ratio: selectedAspectRatio.value,
        model: selectedModel.styleId.toString(),
      };

      setCurrentImageGenMessageId(messageId);

      const metadata = editWithChatImage
        ? { [messageId]: { image: editWithChatImage } }
        : undefined;

      const imageCount = getImageGenCount(
        imageTokensLeft,
        selectedModel.toBeDeductedCredits
      );

      const intentResult = await generateSystemResponse(
        intentPayload,
        selectedModel.default,
        imageCount,
        metadata
      );

      updateServiceFeedbackState(FeatureList.IMAGE_GENERATION);

      if (messages.length === 0 && isHistoryActive) {
        await generateChatTitle.mutateAsync({
          id: chatId,
          messages: updatedMessages,
          last_generated_images: lastGeneratedImages,
          model: selectedModel.styleId.toString(),
          aspect_ratio: selectedAspectRatio.value,
        });
        syncUnifiedChatHistory();
      }

      if (!params.id) {
        router.push(
          `${ABSOLUTE_ROUTES.IMAGE}/${chatId}?${isUtmModelFlow ? `${SEARCH_PARAM_KEYS.UTM_MODEL}=${fullUtmModel}` : ''}`
        );
      }

      logAnalytics({
        userPromptText: prompt,
        aspectRatio: currentAspectRatio.value,
        userModelSelection: selectedModel.name,
        uploadedImagesCount: files.length,
        isUpscale: false,
        isRemoveBg: false,
        messageId,
        intentType: intentResult?.intent_type || '',
      });
    },
    [
      currentImageGenModel,
      user,
      assetId,
      getMessagesForContext,
      getLastGeneratedImages,
      setMessages,
      chatId,
      currentAspectRatio,
      syncUnifiedChatHistory,
      setCurrentImageGenMessageId,
      generateSystemResponse,
      messages.length,
      isHistoryActive,
      params.id,
      logAnalytics,
      setCarryForward,
      router,
      setMessagesMeta,
      isFullViewOpen,
      setAssetId,
      closeFullView,
      generateChatTitle,
      isUtmModelFlow,
      fullUtmModel,
      updateServiceFeedbackState,
      imageTokensLeft,
      getImageGenCount,
    ]
  );

  const regenerateMessage = useCallback(
    async (messageId: string) => {
      const userMessage = messages.find(
        (msg) => msg.id === messageId && msg.role === 'user'
      );

      if (!userMessage || userMessage.role !== 'user') {
        return;
      }

      const files: ChatFileContent[] =
        userMessage.input_images?.map((url, index) => ({
          id: generateId(),
          name: `image-${index}`,
          mimetype: 'image/jpeg',
          type: 'image_url' as const,
          file_url: {
            url,
            meta_data: {
              name: `image-${index}`,
            },
          },
        })) ?? [];

      await sendImageBatchMessage({
        prompt: userMessage.content,
        files,
      });
    },
    [messages, sendImageBatchMessage]
  );

  const removeBackground = useCallback(
    async (asset: ImageGenFinishedStatus) => {
      const newAssetId = await removeAssetBackground(asset);
      setAssetId(newAssetId);
      logAnalytics({
        aspectRatio: currentAspectRatio.value,
        userModelSelection: currentImageGenModel.name,
        uploadedImagesCount: 0,
        isUpscale: false,
        isRemoveBg: true,
      });
    },
    [
      removeAssetBackground,
      setAssetId,
      logAnalytics,
      currentImageGenModel.name,
      currentAspectRatio.value,
    ]
  );

  const upscaleAsset = useCallback(
    async (asset: ImageGenFinishedStatus) => {
      const newAssetId = await upscaleImage(asset);
      setAssetId(newAssetId);
      logAnalytics({
        aspectRatio: currentAspectRatio.value,
        userModelSelection: currentImageGenModel.name,
        uploadedImagesCount: 0,
        isUpscale: true,
        isRemoveBg: false,
      });
    },
    [
      upscaleImage,
      setAssetId,
      logAnalytics,
      currentImageGenModel.name,
      currentAspectRatio.value,
    ]
  );

  const resetImageGenState = useCallback(
    () => resetImageGenChat(),
    [resetImageGenChat]
  );

  useEffect(() => {
    resetImageGenState();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatId]);

  useEffect(() => {
    if (!chatId) return;
    const fetchImageGenMessages = async () => {
      if (isHistoryChat) {
        const imageGenMessages = await getImageGenMessages(chatId);
        if (imageGenMessages) {
          const parsedMessages = parseImageGenMessages(
            imageGenMessages,
            messagesMeta
          );
          setMessages(parsedMessages);
          setIsChatHistory(true);
        }
      }
    };

    if (isHistoryChat) {
      fetchImageGenMessages();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatId, isHistoryChat, chatHistory]);

  useEffect(() => {
    if (
      !loading &&
      imageTokensLeft &&
      imageTokensLeft < leastCreditCount &&
      !isChatHistory
    ) {
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        SUBSCRIPTION_POPUP_TRIGGERS.IMAGE_GENERATION_LIMIT
      );
      sessionStorage.setItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER,
        SUBSCRIPTION_POPUP_TRIGGERS.IMAGE_GENERATION_LIMIT
      );
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
        AtcCtaSource.INSUFFICIENT_CREDITS
      );
      openImageGenLimitModal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageTokensLeft, leastCreditCount, loading, isChatHistory]);

  const value = useMemo(
    () => ({
      formRef,
      isChatHistory,
      currentImageGenMessageId,
      messages,
      setMessages,
      messagesMeta,
      setMessagesMeta,
      chatId,
      loading,
      currentIntent,
      sendImageBatchMessage,
      regenerateMessage,
      removeBackground,
      upscaleAsset,
      setLoading,
      scrollContainerRef,
      registerScrollContainer,
    }),
    [
      formRef,
      isChatHistory,
      messages,
      messagesMeta,
      setMessages,
      setMessagesMeta,
      currentImageGenMessageId,
      chatId,
      loading,
      currentIntent,
      sendImageBatchMessage,
      regenerateMessage,
      removeBackground,
      upscaleAsset,
      setLoading,
      scrollContainerRef,
      registerScrollContainer,
    ]
  );

  return <ImageGenContext value={value}>{children}</ImageGenContext>;
};

export const useImageGenContext = () => {
  const context = use(ImageGenContext);

  if (context === undefined) {
    throw new Error(
      'useImageGenContext must be used within a ImageGenProvider'
    );
  }

  return context;
};
