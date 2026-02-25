'use client';

import type { FC } from 'react';
import type { UserMessage } from '../../chat-messages-list.types';
import type { UIMessage } from '@/types/chat';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { XIcon } from '@repo/icons/x';

import { Button } from '@repo/ui/button';

import { getCDNUrl } from '@repo/utils/cdn';

import { ImageGenTouchpointAsset } from './image-gen-touch-point-asset';
import { useImageGenTouchPoint } from './use-image-gen-touch-point';

interface ImageGenTouchPointProps {
  messageId: UIMessage['id'];
  userMessage: UserMessage;
  forceShow?: boolean;
}

export const ImageGenTouchPoint: FC<ImageGenTouchPointProps> = ({
  messageId,
  userMessage,
  forceShow = false,
}) => {
  const { showTouchpoint, onCarryForward, onClose } = useImageGenTouchPoint({
    messageId,
    userMessage,
    forceShow,
  });

  if (!showTouchpoint) return null;

  return (
    <div className="relative flex w-full gap-4 rounded-3xl border border-secondary bg-surface p-4">
      <div className="flex shrink-0">
        <ImageGenTouchpointAsset
          src={getCDNUrl('images/chat/image-gen-touchpoint-1-1.png')}
          alt="Image Gen Touchpoint 1"
          className="-rotate-[4deg]"
        />
        <ImageGenTouchpointAsset
          src={getCDNUrl('images/chat/image-gen-touchpoint-2-1.png')}
          alt="Image Gen Touchpoint 2"
          className="-ml-6 rotate-[4deg]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-label-lg font-semibold text-primary">
            Try Advanced Image Generation ✨
          </h3>
          <p className="text-body-sm text-secondary">
            Effortlessly create variations, merge images, remove backgrounds,
            and upscale to high resolution, all through simple chat commands.
          </p>
        </div>

        <Button
          variant="brand-tonal"
          size="sm"
          shape="pill"
          onClick={onCarryForward}
          className="w-fit"
        >
          Take It Further
          <ArrowUpRightIcon className="size-5" />
        </Button>
      </div>

      <Button
        variant="icon-secondary"
        shape="pill"
        size="icon-xs"
        onClick={onClose}
        className="absolute -top-2 -right-2"
      >
        <XIcon className="size-2 text-primary" />
      </Button>
    </div>
  );
};
