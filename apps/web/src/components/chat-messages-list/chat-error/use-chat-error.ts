import type { ChatErrorProps } from './chat-error.types';
import { useCaptchaStore } from '@repo/stores/captcha-store';

import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { useShallow } from 'zustand/react/shallow';
import { useChatConfigContext } from '@/contexts/chat-config-context';

export const useChatError = ({
  error,
  lastMessage,
  regenerateMessage,
}: ChatErrorProps) => {
  const { currentModelInfo, isLandingPageChat } = useChatConfigContext();

  const { branding, externalLinks } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      branding: state.branding,
      externalLinks: state.externalLinks,
    }))
  );

  const captchaAction = useCaptchaStore((state) => state.captchaAction);

  const handleRegenerateMessage = async () => {
    if (!lastMessage) {
      return;
    }
    if (isLandingPageChat) {
      captchaAction(() => regenerateMessage(lastMessage.id, currentModelInfo));
      return;
    }

    await regenerateMessage(lastMessage.id, currentModelInfo);
  };

  return {
    error,
    handleRegenerateMessage,
    logos: branding.logos,
    externalLinks,
    captchaAction,
  };
};
