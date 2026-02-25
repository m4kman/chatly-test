import type { FC } from 'react';
import type { ChatLimitMessageProps } from './chat-limit-message.types';
import { FeatureList } from '@repo/constants/features';
import { clientEnv } from '@repo/env/client';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

import Link from 'next/link';
import { useChatLimitMessage } from './use-chat-limit-message';

export const ChatLimitMessage: FC<ChatLimitMessageProps> = ({
  showChatLimitMessage,
}) => {
  const {
    message,
    redirectLink,
    onClick,
    messageButtonText,
    logos,
    isLandingPageChat,
    isBannerVisible,
  } = useChatLimitMessage();

  if (!showChatLimitMessage) return null;

  return (
    <div
      className={cn(
        'flex min-h-[calc(100dvh-570px)] w-full flex-col gap-6 tablet:min-h-[calc(100dvh-480px)]',
        {
          'min-h-[calc(100dvh-500px)] tablet:min-h-[calc(100dvh-600px)]':
            isLandingPageChat && !isBannerVisible,
          'min-h-[calc(100dvh-500px)] tablet:min-h-[calc(100dvh-650px)]':
            isLandingPageChat && isBannerVisible,
          'min-h-[calc(100dvh-620px)] tablet:min-h-[calc(100dvh-520px)]':
            !isLandingPageChat && isBannerVisible,
        }
      )}
    >
      <div className="flex flex-col gap-4 laptop:flex-row">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-secondary">
          <Image
            src={getCDNUrl(logos[FeatureList.AI_CHAT])}
            alt={`${clientEnv.NEXT_PUBLIC_BRAND_NAME} Logo`}
            width={28}
            height={28}
            className="rounded-full"
          />
        </div>
        <p className="text-body-sm text-primary">{message}</p>
      </div>
      <div className="w-full laptop:px-14">
        <Button
          variant="brand-tonal"
          size="md"
          shape="rect"
          className="flex w-fit gap-2"
          asChild
        >
          <Link href={redirectLink} onClick={onClick} prefetch>
            <span>{messageButtonText}</span>
            <ArrowUpRightIcon className="size-[18px]" />
          </Link>
        </Button>
      </div>
    </div>
  );
};
