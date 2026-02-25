'use client';

import type { PublicationContext } from 'centrifuge';
import { SOCKET_PUBLICATION_EVENTS } from '@repo/constants/socket';
import { useCallback } from 'react';

import { toast } from '@/components/toast';
import { ImageGenStatus } from '@/types/image-generation';

import { useHandleImageGenerationEvents } from './hooks/use-handle-image-generation-events';

export const useSocketEventHandler = () => {
  const {
    handleImageGenerationPendingEvent,
    handleImageGenerationFinishedEvent,
    handleImageGenerationErrorEvent,
  } = useHandleImageGenerationEvents();

  const handleSocketEvent = useCallback(
    (ctx: PublicationContext) => {
      switch (ctx.data.type) {
        case SOCKET_PUBLICATION_EVENTS.OBJECT_CREATED: {
          const dataObject = ctx.data.data.object;

          switch (dataObject.message) {
            case ImageGenStatus.FINISHED:
              handleImageGenerationFinishedEvent(dataObject);
              break;

            case ImageGenStatus.ERROR:
              toast.error(
                'An error occurred generating your image. Please try again.'
              );
              handleImageGenerationErrorEvent(dataObject);
              break;

            case ImageGenStatus.PENDING:
            case ImageGenStatus.PROCESSING:
              handleImageGenerationPendingEvent(dataObject);
              break;

            default:
              handleImageGenerationPendingEvent(dataObject);
              break;
          }
          break;
        }
        default:
          break;
      }
    },
    [
      handleImageGenerationPendingEvent,
      handleImageGenerationFinishedEvent,
      handleImageGenerationErrorEvent,
    ]
  );

  return { handleSocketEvent };
};
