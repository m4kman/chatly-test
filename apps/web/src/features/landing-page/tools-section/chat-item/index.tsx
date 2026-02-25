import type { FC } from 'react';
import type { ChatMockupChatProps } from '../chat-mockup.types';
import { Avatar, AvatarFallback, AvatarImage } from '@repo/ui/avatar';
import { cn } from '@repo/ui/cn';

import Image from 'next/image';

export const LandingPageChatItem: FC<ChatMockupChatProps> = ({
  file,
  message,
  isSystem,
  icon,
}) => {
  return (
    <div>
      {file != null ? (
        <div className="flex flex-col items-end gap-6 rounded-xl p-4">
          <div className="flex justify-between">
            <div className="relative flex items-center gap-2 rounded-xl border border-secondary p-2">
              <Image
                src={file.icon}
                alt={file.name}
                width={32}
                height={32}
                className="rounded-full"
              />
              <div className="flex flex-col">
                <p className="text-body-sm font-medium text-primary">
                  {file.name}
                </p>
                <p className="text-body-sm text-secondary">{file.extension}</p>
              </div>
            </div>
          </div>
          <p className="max-w-[467px] rounded-[28px] bg-surface-secondary p-4 text-body-md text-primary">
            {message}
          </p>
        </div>
      ) : (
        <div
          className={cn('flex gap-4', {
            'justify-end': !isSystem,
          })}
        >
          {isSystem && (
            <div className="flex gap-2">
              <Avatar className="size-8 border border-secondary">
                <AvatarImage src={icon} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </div>
          )}

          <div
            className={cn('text-body-md text-primary', {
              'max-w-[467px] rounded-[28px] bg-surface-secondary p-4':
                !isSystem,
            })}
          >
            {message}
          </div>
        </div>
      )}
    </div>
  );
};
