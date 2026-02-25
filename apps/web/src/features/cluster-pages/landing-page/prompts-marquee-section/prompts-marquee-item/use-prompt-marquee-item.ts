import { useCaptchaStore } from '@repo/stores/captcha-store';

import { useChatContext } from '@/contexts/chat-context';

export const usePromptMarqueeItem = () => {
  const { sendMessage } = useChatContext();
  const { captchaAction } = useCaptchaStore();

  const handleSendMessage = (prompt: string) => {
    captchaAction(() => sendMessage(prompt));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return {
    handleSendMessage,
  };
};
