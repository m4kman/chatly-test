import type { FC } from 'react';
import type { ChatPresetProps } from './chat-preset.types';

import { Button } from '@repo/ui/button';

import { ProBanner } from '../pro-banner';

export const ChatPreset: FC<ChatPresetProps> = ({
  icon,
  title,
  showProBanner,
  onClick,
  isLandingPage,
}) => {
  return (
    <Button
      variant="none"
      size="none"
      onClick={onClick}
      className="flex items-center justify-center gap-2 rounded-xl border border-secondary bg-fill-variant p-2 pr-2.5 hover:bg-fill-secondary-hover focus-visible:border-tertiary focus-visible:ring-0 active:bg-fill-secondary-active"
    >
      {isLandingPage ? (
        icon
      ) : (
        <div
          // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- SVG icon from trusted remote config
          dangerouslySetInnerHTML={{ __html: icon }}
          className="[&>svg]:size-5"
        />
      )}
      <p className="text-label-md whitespace-nowrap text-secondary select-none">
        {title}
      </p>
      {showProBanner && <ProBanner />}
    </Button>
  );
};
