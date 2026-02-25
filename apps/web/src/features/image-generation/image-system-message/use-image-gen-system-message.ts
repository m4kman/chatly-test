import { MESSAGE_ROLES } from '@repo/constants/common';
import { useTheme } from 'next-themes';
import { useMemo, useRef } from 'react';

import { getMarkdownComponents } from '@/components/chat-messages-list/system-message/system-message.utils';
import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';
import { useAnimatedText } from '@/hooks/use-animated-text';
import { useUserStoreContext } from '@/stores/user-store';

interface UseImageGenSystemMessageParams {
  id: string;
  content: string;
}

export const useImageGenSystemMessage = ({
  id,
  content,
}: UseImageGenSystemMessageParams) => {
  const { isChatHistory, messages } = useImageGenContext();

  const userId = useUserStoreContext((state) => state.user?.id);
  const markdownRef = useRef<HTMLDivElement>(null);

  const isIntentLoading =
    messages[messages.length - 1].id === MESSAGE_ROLES.USER;

  const { animatedText } = useAnimatedText({ text: content });

  const textToRender = isChatHistory ? content : animatedText;
  const shouldShowLoader = isChatHistory ? false : isIntentLoading;

  const { resolvedTheme } = useTheme();

  const markdownComponents = useMemo(() => {
    return getMarkdownComponents({
      messageId: id,
      userId: userId ?? '',
      isLast: true,
      isDark: resolvedTheme === 'dark',
    });
  }, [id, userId, resolvedTheme]);

  return { markdownRef, markdownComponents, textToRender, shouldShowLoader };
};
