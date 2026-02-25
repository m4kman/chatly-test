import type { FC } from 'react';

import { TextLinesIcon } from '@repo/icons/text-lines-icon';
import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';

export const MiniAppNoOutputPlaceholder: FC = () => {
  const { outputPlaceholderText } = useMiniAppContext();
  return (
    <div className="flex min-h-full w-full flex-col items-center justify-center gap-6">
      <div className="flex size-[92px] items-center justify-center rounded-full bg-fill-secondary [&>svg]:stroke-4">
        <TextLinesIcon className="size-[38px] text-tertiary" />
      </div>
      <span className="text-center text-body-md text-secondary">
        {outputPlaceholderText}
      </span>
    </div>
  );
};
