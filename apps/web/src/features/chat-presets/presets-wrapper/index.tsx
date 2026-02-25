import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

import { useChatConfigContext } from '@/contexts/chat-config-context';

export const PresetsWrapper: FC<PropsWithChildren> = ({ children }) => {
  const { currentPromptPreset } = useChatConfigContext();

  return (
    <div
      className={cn('w-full py-5 tablet:py-8', {
        'opacity-0': currentPromptPreset,
      })}
    >
      <div
        className={cn({
          'pointer-events-none': currentPromptPreset,
        })}
      >
        {children}
      </div>
    </div>
  );
};
