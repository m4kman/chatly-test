'use client';

import type { RefObject } from 'react';
import type { ChatMessageSyncResponse } from '@/services/chat/chat-service.types';
import { useBannerStore } from '@repo/stores/banner-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { useParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { useOnClickOutside } from 'usehooks-ts';
import { useShallow } from 'zustand/react/shallow';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useChatContext } from '@/contexts/chat-context';
import { useGetChatMessages } from '@/hooks/chats';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useUtmModel } from '@/hooks/use-utm-model';
import { useUserStoreContext } from '@/stores/user-store';

interface UseChatLayoutParams {
  initialMessages?: ChatMessageSyncResponse[] | null;
}

export const useChatLayout = ({
  initialMessages,
}: UseChatLayoutParams = {}) => {
  const params = useParams();
  const chatIdFromParams = params.id?.toString();

  const {
    messages,
    loading,
    regenerateMessage,
    error,
    hydrateMessages,
    isChatHistory,
    isHydrated,
  } = useChatContext();

  const { isBannerVisible } = useBannerStore();

  const hasHydratedInitial = useRef(false);
  const previousChatId = useRef<string | undefined>(chatIdFromParams);

  const shouldFetchClientSide =
    !!chatIdFromParams && messages.length === 0 && !initialMessages?.length;

  const {
    data: fetchedMessages,
    isFetching,
    isSuccess,
  } = useGetChatMessages({
    chatId: chatIdFromParams,
    enabled: shouldFetchClientSide,
  });

  const showNewChat = !chatIdFromParams && messages.length === 0;
  const showLoading =
    !!chatIdFromParams && messages.length === 0 && (isFetching || !isHydrated);

  const { setCurrentPromptPreset, setCurrentModel, currentModelInfo } =
    useChatConfigContext();
  const promptPresetsRef = useRef<HTMLDivElement>(null);
  const user = useUserStoreContext((state) => state.user);
  const { models, greetings } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      models: state.models,
      greetings: state.greetings.chat,
    }))
  );

  const { isUtmModelFlow, utmModel } = useUtmModel();
  const { isSubscriptionActive } = useUserSubscriptionInfo();

  const showModelDashboard =
    currentModelInfo && isUtmModelFlow && !isSubscriptionActive;

  useEffect(() => {
    if (isSuccess && fetchedMessages && fetchedMessages.length > 0) {
      hydrateMessages(fetchedMessages);
    }
  }, [isSuccess, fetchedMessages, hydrateMessages]);

  useEffect(() => {
    if (previousChatId.current !== chatIdFromParams) {
      hasHydratedInitial.current = false;
      previousChatId.current = chatIdFromParams;
    }
  }, [chatIdFromParams]);

  useEffect(() => {
    if (
      initialMessages &&
      initialMessages.length > 0 &&
      !hasHydratedInitial.current
    ) {
      hasHydratedInitial.current = true;
      hydrateMessages(initialMessages);
    }
  }, [initialMessages, hydrateMessages]);

  useEffect(() => {
    if (utmModel) {
      const matchingModel = models.find((m) => m.utmParam === utmModel);
      if (matchingModel) {
        setCurrentModel(matchingModel.name);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [models, utmModel]);

  useOnClickOutside(promptPresetsRef as RefObject<HTMLDivElement>, () => {
    setCurrentPromptPreset(null);
  });

  return {
    chatIdFromParams,
    messages,
    loading,
    isChatHistory,
    showNewChat,
    showLoading,
    isFetching,
    regenerateMessage,
    error,
    showModelDashboard,
    greetings,
    promptPresetsRef,
    isBannerVisible,
    user,
  };
};
