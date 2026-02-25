import type { SystemMessage } from '@/types/chat';
import { MESSAGE_ROLES } from '@repo/constants/common';

import { useMemo } from 'react';
import { useChatContext } from '@/contexts/chat-context';
import { SystemMessageTypeEnum } from '@/types/chat';

interface UseCitationParams {
  messageId: string;
  href: string;
}

export const useCitation = ({ messageId, href }: UseCitationParams) => {
  const { messages } = useChatContext();

  const currentMessage = useMemo(
    () =>
      messages.find(
        (msg): msg is SystemMessage =>
          msg.role === MESSAGE_ROLES.ASSISTANT && msg.id === messageId
      ),
    [messages, messageId]
  );

  const content = useMemo(
    () =>
      currentMessage?.content[
        SystemMessageTypeEnum.TOOL_RESULT
      ].web_results.find((m) => m.url === href)?.content,
    [currentMessage, href]
  );

  return { content };
};
