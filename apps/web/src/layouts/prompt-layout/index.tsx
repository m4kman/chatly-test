'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import { clientEnv } from '@repo/env/client';

import { ImagineTouchpoint } from '@/components/imagine-touchpoint';
import { ChatFormProvider } from '@/contexts/chat-form-context';
import { usePromptLayout } from './use-prompt-layout';

export const PromptLayout: FC<PropsWithChildren> = ({ children }) => {
  const { showModelDashboard, disclaimer } = usePromptLayout();

  return (
    <ChatFormProvider>
      <div className="flex size-full flex-col items-center justify-between overflow-hidden">
        {children}
        <span className="w-full pb-2 text-center text-label-xs text-wrap text-tertiary tablet:text-label-sm tablet:whitespace-nowrap">
          {showModelDashboard
            ? disclaimer
            : `${clientEnv.NEXT_PUBLIC_BRAND_NAME} can make
              mistakes. Check important info.`}
        </span>
        <ImagineTouchpoint />
      </div>
    </ChatFormProvider>
  );
};
