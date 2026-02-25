'use client';

import type { ChatPresetEnum } from '@repo/constants/chat-presets';
import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import type { ChatConfigContextState } from '@/contexts/chat-config-context/chat-config-context.types';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useSearchParams } from 'next/navigation';

import { createContext, use, useEffect, useMemo, useState } from 'react';
import { CHAT_SEARCH_PARAMS } from '@/constants/chat';

import { useUtmModel } from '@/hooks/use-utm-model';
import { ModelMap } from './chat-config.classes';

const ChatConfigContext = createContext<ChatConfigContextState | undefined>(
  undefined
);

export const ChatConfigProvider: FC<PropsWithChildren> = ({ children }) => {
  const models = useRemoteConfigStoreContext((state) => state.models);
  const modelMap = useMemo(() => new ModelMap(models), [models]);
  const searchParams = useSearchParams();

  const { isUtmModelFlow, utmModel } = useUtmModel();

  const [currentPromptPreset, setCurrentPromptPreset] =
    useState<ChatPresetEnum | null>(null);

  const [isModelPageChat, setIsModelPageChat] = useState(false);

  const modelFromUrl = searchParams.get(CHAT_SEARCH_PARAMS.MODEL);

  const [currentModelInfo, setCurrentModelInfo] = useState(() => {
    if (modelFromUrl) {
      return modelMap.getModelByName(modelFromUrl);
    }

    if (isUtmModelFlow && utmModel) {
      return modelMap.getModelByUtmParam(utmModel);
    }

    return modelMap.getDefaultModel();
  });

  const [isLandingPageChat, setIsLandingPageChat] = useState(false);

  const getModelInfo = useMemo(() => {
    return (model: string) => {
      if (isUtmModelFlow) {
        return modelMap.getModelByFreeUserKey(model);
      }
      if (isLandingPageChat) {
        return modelMap.getModelByGuestUserKey(model);
      }
      return modelMap.getModelByKey(model);
    };
  }, [modelMap, isUtmModelFlow, isLandingPageChat]);

  const providers = useMemo(() => {
    const providerMap = new Map<string, string>();
    models.forEach((model) => {
      if (!providerMap.has(model.provider)) {
        providerMap.set(model.provider, model.image);
      }
    });
    return Array.from(providerMap.entries()).map(([name, image]) => ({
      name,
      image,
    }));
  }, [models]);

  useEffect(() => {
    const modelFromSearchParams = searchParams.get(CHAT_SEARCH_PARAMS.MODEL);
    if (modelFromSearchParams) {
      setCurrentModelInfo(modelMap.getModelByName(modelFromSearchParams));
    }
  }, [searchParams, modelMap]);

  const value = useMemo(
    () => ({
      defaultModel: modelMap.getDefaultModel(),
      currentModelInfo,
      setCurrentModel: (modelName: string) =>
        setCurrentModelInfo(modelMap.getModelByName(modelName)),
      currentPromptPreset,
      setCurrentPromptPreset,
      getModelInfoByName: (modelName: string) =>
        modelMap.getModelByName(modelName),
      getModelInfo,
      resetChatStates: () => {
        setCurrentModelInfo(modelMap.getDefaultModel());
      },
      isModelPageChat,
      setIsModelPageChat,
      isLandingPageChat,
      setIsLandingPageChat,
      providers,
    }),
    [
      currentModelInfo,
      currentPromptPreset,
      modelMap,
      isModelPageChat,
      isLandingPageChat,
      getModelInfo,
      providers,
    ]
  );

  return <ChatConfigContext value={value}>{children}</ChatConfigContext>;
};

export const useChatConfigContext = () => {
  const context = use(ChatConfigContext);
  if (!context) {
    throw new Error(
      'useChatConfigContext must be used within a ChatConfigContext'
    );
  }
  return context;
};
