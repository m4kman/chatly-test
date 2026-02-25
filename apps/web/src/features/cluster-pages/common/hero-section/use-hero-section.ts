import type { RefObject } from 'react';
import { useCaptchaStore } from '@repo/stores/captcha-store';
import { useEffect, useRef } from 'react';
import { useOnClickOutside } from 'usehooks-ts';

import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useChatContext } from '@/contexts/chat-context';

export const useHeroSection = (modelName?: string) => {
  const {
    setCurrentModel,
    setCurrentPromptPreset,
    setIsLandingPageChat,
    setIsModelPageChat,
    resetChatStates,
  } = useChatConfigContext();
  const { messages, triggerIdChange } = useChatContext();
  const showTurnstile = useCaptchaStore((state) => state.showTurnstile);
  const promptPresetsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (modelName) {
      setCurrentModel(modelName);
      setIsModelPageChat(true);
    } else {
      resetChatStates();
    }
    setIsLandingPageChat(true);

    return () => {
      setIsLandingPageChat(false);
      setIsModelPageChat(false);
      resetChatStates();
      triggerIdChange();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelName]);

  useOnClickOutside(promptPresetsRef as RefObject<HTMLDivElement>, () => {
    setCurrentPromptPreset(null);
  });

  return {
    isLandingPageChatActive: messages.length !== 0,
    promptPresetsRef,
    messages,
    showTurnstile,
  };
};
