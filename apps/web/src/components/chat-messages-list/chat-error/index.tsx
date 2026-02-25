import type { FC } from 'react';
import type { ChatErrorProps } from './chat-error.types';
import { FeatureList } from '@repo/constants/features';
import { clientEnv } from '@repo/env/client';
import { AlertCircleIcon } from '@repo/icons/alert-circle';
import { RefreshIcon } from '@repo/icons/refresh';
import { Button } from '@repo/ui/button';
import { getCDNUrl } from '@repo/utils/cdn';

import Image from 'next/image';
import { CustomLink } from '@/components/custom-link';

import { CHAT_ERROR_MESSAGES } from '@/constants/chat-errors';
import { useChatError } from './use-chat-error';

export const ChatError: FC<ChatErrorProps> = ({
  error,
  lastMessage,
  regenerateMessage,
}) => {
  const {
    error: chatError,
    handleRegenerateMessage,
    externalLinks,
    logos,
  } = useChatError({
    error,
    lastMessage,
    regenerateMessage,
  });

  if (!chatError || chatError === CHAT_ERROR_MESSAGES.FREE_CHAT_LIMIT) {
    return null;
  }

  return (
    <div className="space-y-10">
      <div className="flex w-full gap-4">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-secondary">
          <Image
            src={getCDNUrl(logos[FeatureList.AI_CHAT])}
            alt={`${clientEnv.NEXT_PUBLIC_BRAND_NAME} Logo`}
            className="rounded-full"
            width={28}
            height={28}
          />
        </div>

        <div className="flex w-full gap-3 rounded-2xl border border-critical bg-surface-critical p-4">
          <AlertCircleIcon className="text-critical" />
          <p className="text-body-sm text-primary">
            There was an issue while processing your request. If this issue
            persists please contact customer support at{' '}
            <CustomLink
              className="underline"
              href={`mailto:${externalLinks.SUPPORT_EMAIL}`}
            >
              {externalLinks.SUPPORT_EMAIL}
            </CustomLink>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center">
        <Button
          size="md"
          variant="outline"
          className="gap-2"
          onClick={handleRegenerateMessage}
        >
          <RefreshIcon className="size-4.5" />
          <span className="text-body-md font-medium">Regenerate</span>
        </Button>
      </div>
    </div>
  );
};
