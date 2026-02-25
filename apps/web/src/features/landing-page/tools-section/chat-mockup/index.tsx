'use client';

import type { FC } from 'react';
import type { ChatMockupProps } from '../chat-mockup.types';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

import Link from 'next/link';

import { useChatConfigContext } from '@/contexts/chat-config-context';
import { LandingPageChatItem } from '../chat-item';

export const ChatMockup: FC<ChatMockupProps> = ({
  index,
  title,
  description,
  chat,
}) => {
  const { setCurrentModel, defaultModel } = useChatConfigContext();

  return (
    <div
      className={cn(
        'flex flex-col gap-6 tablet:items-center desktop:flex-row desktop:justify-between',
        {
          'desktop:flex-row-reverse': index % 2,
        }
      )}
    >
      <div className="flex flex-col gap-2 tablet:max-w-[700px] desktop:max-w-[350px]">
        <h2 className="text-heading-sm font-bold text-primary tablet:text-heading-lg">
          {title}
        </h2>
        <div className="flex flex-col items-start gap-4">
          <p className="text-body-sm text-secondary">{description}</p>
          <Button asChild variant="primary" size="md" className="font-medium">
            <Link
              href={`${ABSOLUTE_ROUTES.ROOT}`}
              onClick={() => setCurrentModel(defaultModel.name)}
            >
              Try Chatly Now
            </Link>
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl shadow-[0px_10px_20px_0px_rgba(0,0,0,0.08)] tablet:max-w-[700px]">
        <div className="flex gap-2 bg-inverse px-6 py-5">
          <span className="size-3 rounded-full bg-[#F64747]" />
          <span className="size-3 rounded-full bg-[#EFC65F]" />
          <span className="size-3 rounded-full bg-[#3FD13C]" />
        </div>
        <div className="flex flex-col gap-8 bg-primary p-6">
          {chat.map((data) => (
            <LandingPageChatItem key={data.id} {...data} />
          ))}
        </div>
      </div>
    </div>
  );
};
