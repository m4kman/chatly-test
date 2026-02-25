'use client';

import type { Model } from '@repo/types/remote-config';
import type { Dayjs } from 'dayjs';
import type { FC, PropsWithChildren } from 'react';
import type {
  ChatContextState,
  LogAnalyticsParams,
} from './chat-context.types';
import type { ChatMessageSyncResponse } from '@/services/chat/chat-service.types';
import type { ChatFileContent, UserMessage } from '@/types/chat';
import { AUTH_TRIGGERS } from '@repo/constants/analytic-events/auth-triggers';
import { COMMON_EVENT_VALUES } from '@repo/constants/analytic-events/common';
import { ProcessingStatus } from '@repo/constants/analytic-events/processing-status';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { AI_CHAT_METADATA } from '@repo/constants/metadata';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { clientEnv } from '@repo/env/client';
import { useCaptchaStore } from '@repo/stores/captcha-store';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { SubscriptionProductType } from '@repo/types/subscription';
import { generateId } from '@repo/utils/generate-id';
import { getURLWithParams } from '@repo/utils/url';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import dayjs from 'dayjs';
import { useParams, usePathname, useRouter } from 'next/navigation';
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
import { toast } from '@/components/toast';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { CHAT_SEARCH_PARAMS } from '@/constants/chat';
import { CHAT_API_URLS } from '@/constants/chat-endpoints';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useLogout } from '@/hooks/auth/use-logout';

import { useUpdateServiceFeedbackState } from '@/hooks/service-feedback';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useChat } from '@/hooks/use-chat';
import { useDynamicMetadata } from '@/hooks/use-dynamic-metadata';
import { useProItem } from '@/hooks/use-pro-item';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';
import { useUtmModel } from '@/hooks/use-utm-model';
import { getMessages, saveChatTitle } from '@/services/chat';
import { useOrganizationStore } from '@/stores/organization-store';
import { useUserPersonalitiesStore } from '@/stores/user-personalities-store';
import { useUserStoreContext } from '@/stores/user-store';
import { SystemMessageTypeEnum } from '@/types/chat';
import { createModelNameForEvent } from '@/utils/analytic-events/model';
import { getBearerToken, handleTokenRestore } from '@/utils/auth/token';
import { getPromptText } from '@/utils/chat';
import { parseChatHistoryResponse } from '@/utils/chat-history';
import { isChatInHistory } from '@/utils/history';
import { useChatHistoryContext } from '../chat-history-context';
import { useHistoryContext } from '../history-context';

const ChatContext = createContext<ChatContextState | undefined>(undefined);

export const ChatProvider: FC<PropsWithChildren> = ({ children }) => {
  const [shouldChangeId, setShouldChangeId] = useState(false);
  const [isChatHistory, setIsChatHistory] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  const params = useParams();
  const user = useUserStoreContext((state) => state.user);
  const selectedPersonality = useUserPersonalitiesStore(
    (state) => state.selectedPersonality
  );

  const { isSubscriptionActive } = useUserSubscriptionInfo();

  const { isHistoryActive, contextWindow, ltmCount, toolCalls, memoriesCount } =
    useRemoteConfigStoreContext(
      useShallow((state) => ({
        isHistoryActive: state.isHistoryActive,
        contextWindow: state.contextWindow,
        ltmCount: state.ltmCount,
        toolCalls: state.toolCalls,
        memoriesCount: state.memoriesCount,
      }))
    );

  const { currentModelInfo, isLandingPageChat, currentPromptPreset } =
    useChatConfigContext();

  const organizationId = useOrganizationStore((state) => state.organizationId);
  const { aggregator } = useAnalyticsContext();
  const { chatHistory, syncUnifiedChatHistory } = useChatHistoryContext();

  const { deviceType } = useHistoryContext();

  const { isUtmModelFlow } = useUtmModel();

  const router = useRouter();
  const {
    page,
    email,
    userId,
    userAccountStatus,
    userPlanPeriod,
    slug,
    userPlan,
    source,
  } = useUserAnalyticsInfo();

  const { setCarryForward } = useCarryForward();
  const updateServiceFeedbackState = useUpdateServiceFeedbackState();

  const openDialog = useDialogStore((state) => state.openDialog);
  const openProModal = useCallback(
    (dialogName: DialogName) => {
      openDialog(dialogName);
    },
    [openDialog]
  );
  const { checkProAccessRequirement, activePlanName } = useProItem();
  const logoutHandler = useLogout();

  const id = useMemo(
    () => {
      return params.id?.toString() ?? generateId();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [params.id, shouldChangeId, user?.id]
  );

  const isHistoryChat = useMemo(() => {
    return isChatInHistory({ chatId: id, chatHistory });
  }, [id, chatHistory]);

  useDynamicMetadata({
    feature: FeatureList.AI_CHAT,
    title: isHistoryChat?.title ?? AI_CHAT_METADATA.title,
    description: isHistoryChat?.summary ?? AI_CHAT_METADATA.description,
  });

  const isMemoryEnabled = useMemo(
    () => user?.settings.memoriesEnabled && isSubscriptionActive,
    [isSubscriptionActive, user?.settings.memoriesEnabled]
  );

  const getUseChatHeaders = useCallback(() => {
    const token = useCaptchaStore.getState().token; // always get the latest
    return {
      'X-Cft-Token':
        isLandingPageChat && clientEnv.NEXT_PUBLIC_IS_PRODUCTION_DEPLOYMENT
          ? token
          : '',
      'X-Org-Id': organizationId ?? '',
      Authorization: !isLandingPageChat ? getBearerToken() : '',
    };
  }, [isLandingPageChat, organizationId]);

  const chatUrl = useMemo(() => {
    if (isLandingPageChat) {
      return CHAT_API_URLS.FREE_CHAT_COMPLETION_URL;
    }

    return CHAT_API_URLS.CHAT_COMPLETION_URL;
  }, [isLandingPageChat]);

  const getModel = useCallback(
    (model?: Model) => {
      if (isLandingPageChat) {
        return model?.guestUserKey ?? currentModelInfo.guestUserKey;
      }
      if (isUtmModelFlow) {
        return model?.freeUserKey ?? currentModelInfo.freeUserKey;
      }
      return model?.model ?? currentModelInfo.model;
    },
    [isLandingPageChat, currentModelInfo, isUtmModelFlow]
  );

  const {
    messages,
    loading,
    sendMessage: sendMessageForStream,
    stopMessage,
    regenerateMessage: regenerateMessageFunction,
    error,
    appendMessages,
    isReasoning,
    currentContentType,
    currentToolName,
    isWebSearch,
    setIsWebSearch,
    hasToolCallAfterToken,
    sourcesMap,
    setSourcesMap,
    setChatSummary,
  } = useChat({
    id,
    temperature: currentModelInfo.temperature,
    contextWindow,
    getHeaders: getUseChatHeaders,
    url: chatUrl,
    ltmCount,
    tools: toolCalls,
    memoriesCount,
    isMemoryEnabled,
  });

  const [fileIncluded, setFileIncluded] = useState(false);

  const [messagesReasonedTimeMap, setMessagesReasonedTimeMap] = useState<
    Record<string, number>
  >({});
  const reasoningStartTime = useRef<Dayjs | null>(null);

  const logAnalytics = useCallback(
    ({
      files,
      modelName,
      promptText,
      chatId,
      messageId,
      regeneration,
    }: LogAnalyticsParams) => {
      const analyticModelName = createModelNameForEvent(modelName);
      const fileUploadType = files.map((file) => file.mimetype).join(', ');

      const presetChosen = sessionStorage.getItem(
        ANALYTICS_SESSION_STORAGE_KEYS.GENERATION_PRESET
      );
      sessionStorage.removeItem(
        ANALYTICS_SESSION_STORAGE_KEYS.GENERATION_PRESET
      );

      aggregator.log(
        ANALYTIC_EVENTS.chat_generation.withProperties({
          file_upload_type: fileUploadType || COMMON_EVENT_VALUES.NONE,
          upload_used: !!fileUploadType.length,
          processing_error: error ?? 'NA',
          processing_status: error
            ? ProcessingStatus.FAILURE
            : ProcessingStatus.SUCCESS,
          page_name: page,
          source,
          slug,
          model: analyticModelName,
          email,
          user_id: userId,
          distinct_id: userId,
          prompt_text: promptText,
          presets: presetChosen ?? COMMON_EVENT_VALUES.NONE,
          message_id: messageId,
          chat_id: chatId,
          user_account_status: userAccountStatus,
          user_plan_period: userPlanPeriod,
          regeneration,
          user_plan: userPlan,
          device: deviceType,
          ...extractUtmParamsFromCookies(),
        })
      );
    },
    [
      aggregator,
      error,
      page,
      email,
      userId,
      userAccountStatus,
      userPlanPeriod,
      slug,
      userPlan,
      deviceType,
      source,
    ]
  );

  const sendMessage = useCallback(
    async (prompt: string, files: ChatFileContent[] = []) => {
      if (isChatHistory) setIsChatHistory(false);
      setFileIncluded(files.length > 0);
      const model = getModel();

      const userMessage: UserMessage = {
        id: generateId(),
        model,
        role: 'user',
        content: [
          ...(prompt
            ? [
                {
                  type: 'text' as const,
                  text: prompt,
                },
              ]
            : []),
          ...files,
        ],
      };

      const currentUrl = new URL(window.location.href);
      const utmModel = currentUrl.searchParams.get(SEARCH_PARAM_KEYS.UTM_MODEL);

      if (!user && !isLandingPageChat) {
        const redirectURL = new URL(
          ABSOLUTE_ROUTES.ROOT,
          window.location.origin
        );

        setCarryForward({
          prompt,
          files,
          feature: FeatureList.AI_CHAT,
        });

        redirectURL.searchParams.set(
          CHAT_SEARCH_PARAMS.MODEL,
          currentModelInfo.name
        );

        if (utmModel) {
          redirectURL.searchParams.set(SEARCH_PARAM_KEYS.UTM_MODEL, utmModel);
        }

        // session storage for signup trigger
        if (!currentPromptPreset)
          sessionStorage.setItem(
            ANALYTICS_SESSION_STORAGE_KEYS.AUTH_TRIGGER,
            AUTH_TRIGGERS.CHAT_GENERATION
          );

        router.push(
          getURLWithParams(ABSOLUTE_ROUTES.AUTH, {
            [SEARCH_PARAM_KEYS.REDIRECT]: redirectURL.href,
          })
        );
        return;
      }

      if (
        checkProAccessRequirement({
          isPro: currentModelInfo.isPro,
          isModelSelection: false,
        })
      ) {
        if (activePlanName === SubscriptionProductType.STARTER) {
          openProModal(DialogName.BASIC_TO_STANDARD_MODAL);
          return;
        }
        openProModal(DialogName.PRO_MODAL);
        return;
      }

      if (!isLandingPageChat) {
        await handleTokenRestore({ logoutHandler });
      }

      if (!params.id && !isLandingPageChat) {
        const newUrl = utmModel
          ? `${ABSOLUTE_ROUTES.CHAT}/${id}?${SEARCH_PARAM_KEYS.UTM_MODEL}=${utmModel}`
          : `${ABSOLUTE_ROUTES.CHAT}/${id}`;
        window.history.pushState({}, '', newUrl);
      }

      await sendMessageForStream({
        message: userMessage,
        model,
        personality: selectedPersonality?.preferences,
      });

      if (!isLandingPageChat) {
        updateServiceFeedbackState(FeatureList.AI_CHAT);
      }

      if (messages.length === 0 && isHistoryActive && !isLandingPageChat) {
        try {
          await saveChatTitle({ id, messages: [userMessage] });
          syncUnifiedChatHistory();
        } catch {
          toast.error('Error saving chat title');
        }
      }

      if (!isHistoryChat && messages.length !== 0) {
        syncUnifiedChatHistory();
      }

      logAnalytics({
        files,
        modelName: currentModelInfo.name,
        promptText: prompt,
        chatId: id,
        regeneration: false,
        messageId: userMessage.id,
      });
    },
    [
      openProModal,
      selectedPersonality,
      isChatHistory,
      getModel,
      user,
      isLandingPageChat,
      sendMessageForStream,
      params.id,
      messages.length,
      isHistoryActive,
      isHistoryChat,
      syncUnifiedChatHistory,
      logAnalytics,
      currentModelInfo.name,
      id,
      setCarryForward,
      currentPromptPreset,
      router,
      logoutHandler,
      updateServiceFeedbackState,
      activePlanName,
      checkProAccessRequirement,
      currentModelInfo.isPro,
    ]
  );

  const regenerateMessage = useCallback(
    async (messageId: string, modelInfo: Model) => {
      if (isChatHistory) setIsChatHistory(false);
      const messageToRegenerate = messages.find(
        (messageObj) => messageObj.id === messageId
      );

      const files = Array.isArray(messageToRegenerate?.content)
        ? messageToRegenerate?.content.filter(
            (content): content is ChatFileContent =>
              ['file', 'image_url'].includes(content.type)
          )
        : [];

      setFileIncluded(files.length > 0);

      if (!isLandingPageChat) {
        await handleTokenRestore({ logoutHandler });
      }

      const model = getModel(modelInfo);

      await regenerateMessageFunction({
        messageId,
        model,
        modelTemperature: modelInfo
          ? modelInfo.temperature
          : currentModelInfo.temperature,
      });

      logAnalytics({
        files,
        modelName: modelInfo ? modelInfo.name : currentModelInfo.name,
        chatId: id,
        messageId,
        regeneration: true,
        promptText: getPromptText(messageToRegenerate),
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [logAnalytics, messages]
  );

  const hydrateMessages = useCallback(
    (rawMessages: ChatMessageSyncResponse[]) => {
      const parsedMessages = parseChatHistoryResponse({
        messages: rawMessages,
        setSourcesMap,
        tools: toolCalls,
      });
      setIsChatHistory(true);
      setIsHydrated(true);
      appendMessages({
        newMessages: parsedMessages,
        replace: true,
      });
    },
    [appendMessages, setSourcesMap, toolCalls]
  );

  const pathname = usePathname();
  const isOnChatRoute = pathname?.startsWith(ABSOLUTE_ROUTES.CHAT);

  // Fetch messages when chat id changes (fallback for when server-side fetch is not available)
  useEffect(
    () => {
      // Skip if already hydrated from server-side fetch
      if (!isHistoryActive || isLandingPageChat || isHydrated) return;
      // Skip if not on chat route (prevents loading chat messages when on AI Docs route)
      if (!isOnChatRoute) return;

      const fetchMessages = async () => {
        if (id && isHistoryChat && messages.length === 0) {
          const { data } = await getMessages(id);

          const parsedMessages = parseChatHistoryResponse({
            messages: data.messages,
            setSourcesMap,
            tools: toolCalls,
          });
          setIsChatHistory(true);
          appendMessages({
            newMessages: parsedMessages,
            replace: true,
          });
        }
      };

      if (isHistoryChat) {
        setChatSummary(isHistoryChat.summary ?? '');
        fetchMessages();
      }
    },
    // Don't update the dependency array unless needed
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [id, chatHistory, isHydrated, isOnChatRoute]
  );

  useEffect(() => {
    // calculate the time the model reasoned for using dayjs
    if (currentContentType === SystemMessageTypeEnum.REASONING)
      reasoningStartTime.current = dayjs();
    else if (reasoningStartTime.current) {
      const timeTaken = dayjs().diff(reasoningStartTime.current, 'seconds');
      setMessagesReasonedTimeMap((prev) => ({
        ...prev,
        [messages[messages.length - 1].id]: timeTaken,
      }));

      reasoningStartTime.current = null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReasoning]);

  const value = useMemo(
    () => ({
      id,
      messages,
      loading,
      isChatHistory,
      isHydrated,
      sendMessage,
      stopMessage,
      regenerateMessage,
      error,
      appendMessages,
      hydrateMessages,
      fileIncluded,
      triggerIdChange: () => setShouldChangeId((prev) => !prev),
      messagesReasonedTimeMap,
      isReasoning,
      currentContentType,
      currentToolName,
      isWebSearch,
      setIsWebSearch,
      hasToolCallAfterToken,
      sourcesMap,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      currentContentType,
      currentToolName,
      messages,
      loading,
      id,
      error,
      isChatHistory,
      isHydrated,
      hydrateMessages,
      fileIncluded,
      isReasoning,
      messagesReasonedTimeMap,
      isWebSearch,
      setIsWebSearch,
      hasToolCallAfterToken,
      sourcesMap,
    ]
  );

  return <ChatContext value={value}>{children}</ChatContext>;
};

export const useChatContext = () => {
  const context = use(ChatContext);

  if (context === undefined) {
    throw new Error('useChatContext must be used within a ChatProvider');
  }

  return context;
};
