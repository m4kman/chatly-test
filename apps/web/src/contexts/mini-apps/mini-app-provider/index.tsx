import type { FC } from 'react';
import type {
  MiniAppProviderProps,
  SendMiniAppMessageParams,
} from './mini-app-provider.types';
import type { MiniAppViewMode } from '@/features/mini-apps/mini-app-page/mini-app-page.types';

import type { AppendMessagesParams } from '@/hooks/use-chat/use-chat.types';
import type { UIMessage } from '@/types/chat';
import type { MiniAppTemplate } from '@/types/strapi/mini-apps';
import { ExtraFeaturesList } from '@repo/constants/features';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { clientEnv } from '@repo/env/client';
import { useCaptchaStore } from '@repo/stores/captcha-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { generateId } from '@repo/utils/generate-id';
import { getURLWithParams } from '@repo/utils/url';
import { useRouter } from 'next/navigation';
import { createContext, use, useCallback, useMemo } from 'react';
import { useShallow } from 'zustand/shallow';
import { MINI_APP_API_URLS } from '@/constants/chat-endpoints';
import { ModelMap } from '@/contexts/chat-config-context/chat-config.classes';
import { useLogout } from '@/hooks/auth/use-logout';
import { useGetMiniAppBySlugSuspense } from '@/hooks/mini-apps/use-get-mini-app-by-slug-suspense';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useChat } from '@/hooks/use-chat';
import { useUserStoreContext } from '@/stores/user-store';
import { getBearerToken, handleTokenRestore } from '@/utils/auth/token';

export type IMiniAppContext = MiniAppTemplate & {
  miniAppViewMode: MiniAppViewMode;
  sendMessage: (params: SendMiniAppMessageParams) => Promise<void>;
  messages: UIMessage[];
  generatingResponse: boolean;
  error: string | null;
  appendMessages: (params: AppendMessagesParams) => void;
};

const MiniAppContext = createContext<IMiniAppContext | undefined>(undefined);

export const MiniAppProvider: FC<MiniAppProviderProps> = ({
  children,
  slug,
  miniAppViewMode,
}) => {
  const router = useRouter();
  const logoutHandler = useLogout();
  const { data: miniAppData } = useGetMiniAppBySlugSuspense(slug);

  const user = useUserStoreContext((state) => state.user);

  const { models, toolCalls } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      models: state.models,
      toolCalls: state.toolCalls,
    }))
  );

  const modelMap = useMemo(() => new ModelMap(models), [models]);

  const selectedModel = useMemo(() => {
    return (
      modelMap.getModelByKey(miniAppData.model) ?? modelMap.getDefaultModel()
    );
  }, [miniAppData.model, modelMap]);

  const { setCarryForward } = useCarryForward();

  const id = useMemo(() => generateId(), []);

  const getUseChatHeaders = useCallback(() => {
    const token = useCaptchaStore.getState().token;
    return {
      'X-Cft-Token': clientEnv.NEXT_PUBLIC_IS_PRODUCTION_DEPLOYMENT
        ? token
        : '',
      Authorization: getBearerToken(),
    };
  }, []);

  const {
    messages,
    loading,
    sendMessage: sendMessageForStream,
    error,
    appendMessages,
  } = useChat({
    id,
    temperature: 0.5,
    contextWindow: 0,
    getHeaders: getUseChatHeaders,
    url: MINI_APP_API_URLS.MINI_APP_COMPLETION_URL,
    ltmCount: 0,
    tools: toolCalls,
  });

  const sendMessage = useCallback(
    async ({ prompt, formValues }: SendMiniAppMessageParams) => {
      const userMessage = {
        id: generateId(),
        role: 'user' as const,
        model: selectedModel.model,
        content: [
          {
            type: 'text' as const,
            text: prompt,
          },
        ],
      };

      const currentUrl = new URL(window.location.href);

      if (!user) {
        const redirectURL = new URL(currentUrl.href, window.location.origin);

        setCarryForward({
          prompt,
          feature: ExtraFeaturesList.MINI_APPS,
          formValues,
        });

        router.push(
          getURLWithParams(ABSOLUTE_ROUTES.AUTH, {
            [SEARCH_PARAM_KEYS.REDIRECT]: redirectURL.href,
          })
        );
        return;
      }
      await handleTokenRestore({ logoutHandler });

      await sendMessageForStream({
        message: userMessage,
        model: selectedModel.model,
      });
    },
    [
      router,
      logoutHandler,
      sendMessageForStream,
      user,
      setCarryForward,
      selectedModel,
    ]
  );

  const value = useMemo(
    () => ({
      ...miniAppData,
      miniAppViewMode,
      sendMessage,
      messages,
      generatingResponse: loading,
      error,
      appendMessages,
    }),
    [
      miniAppData,
      miniAppViewMode,
      sendMessage,
      messages,
      loading,
      error,
      appendMessages,
    ]
  );

  if (!miniAppData) return null;

  return <MiniAppContext value={value}>{children}</MiniAppContext>;
};

export const useMiniAppContext = () => {
  const context = use(MiniAppContext);
  if (!context) {
    throw new Error('useMiniAppContext must be used within a MiniAppProvider');
  }
  return context;
};
