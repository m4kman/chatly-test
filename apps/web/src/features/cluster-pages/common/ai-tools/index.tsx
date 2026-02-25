'use client';

import type { AiToolTemplateProps } from '@/types/ai-tool-templates';
import { useCaptchaStore } from '@repo/stores/captcha-store';

import { useEffect, useMemo } from 'react';
import { Captcha } from '@/components/captcha';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { Paraphraser } from '@/features/cluster-pages/paraphraser';

interface ChatTemplateProps {
  componentName: string;
  dynamicTemplateProps: AiToolTemplateProps;
  staticTemplateProps: AiToolTemplateProps;
}
export const ChatTemplate = ({
  componentName,
  dynamicTemplateProps,
  staticTemplateProps,
}: ChatTemplateProps) => {
  const { showTurnstile } = useCaptchaStore((state) => ({
    showTurnstile: state.showTurnstile,
  }));

  const { setIsLandingPageChat, resetChatStates } = useChatConfigContext();

  useEffect(() => {
    setIsLandingPageChat(true);
    resetChatStates();
  }, [resetChatStates, setIsLandingPageChat]);

  const selectedComponent = useMemo(() => {
    switch (true) {
      case componentName.includes('paraphraser'): {
        return (
          <Paraphraser
            dynamicTemplateProps={dynamicTemplateProps}
            staticTemplateProps={staticTemplateProps}
          />
        );
      }
      default:
        return null;
    }
  }, [componentName, dynamicTemplateProps, staticTemplateProps]);

  return (
    <div
      className="bg-cover bg-center"
      style={{
        backgroundImage: `url(${dynamicTemplateProps.bgImage?.url ?? staticTemplateProps.bgImage?.url})`,
      }}
    >
      {selectedComponent}
      {showTurnstile && <Captcha />}
    </div>
  );
};
