import type { ChatPresetEnum } from '@repo/constants/chat-presets';
import type { HTMLAttributes, ReactNode } from 'react';

interface BaseChatPresetProps {
  title: ChatPresetEnum;
  showProBanner?: boolean;
  onClick?: HTMLAttributes<HTMLButtonElement>['onClick'];
}

export type ChatPresetProps =
  | (BaseChatPresetProps & {
      icon: ReactNode;
      isLandingPage: true;
    })
  | (BaseChatPresetProps & {
      icon: string;
      isLandingPage?: false;
    });
