import type { SystemMessage as DocsMessage } from '@/types/ai-docs';
import type { SystemMessage, UIMessage } from '@/types/chat';
import { MESSAGE_ROLES } from '@repo/constants/common';

import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useCallback, useRef } from 'react';
import { SystemMessageTypeEnum } from '@/types/chat';

export const useFirstImageMessage = () => {
  const firstImageMessageRef = useRef<
    SystemMessage['id'] | DocsMessage['id'] | null
  >(null);

  const imageGenerationToolCall = useRemoteConfigStoreContext(
    (state) => state.toolCalls.imageGeneration
  );

  const isImageMessage = useCallback(
    (message: SystemMessage | DocsMessage) => {
      const toolCall =
        message.content[SystemMessageTypeEnum.TOOL_CALL][
          imageGenerationToolCall
        ];

      return toolCall?.length > 0;
    },
    [imageGenerationToolCall]
  );

  const isFirstImageMessage = useCallback(
    (message: UIMessage | DocsMessage): boolean => {
      if (message.role === MESSAGE_ROLES.USER) return false;

      if (firstImageMessageRef.current === message.id) return true;
      if (firstImageMessageRef.current !== null) return false;

      const hasImage = isImageMessage(message);
      if (!hasImage) return false;

      firstImageMessageRef.current = message.id;

      return true;
    },
    [isImageMessage]
  );

  return { isFirstImageMessage };
};
