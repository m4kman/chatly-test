import type { Model } from '@repo/types/remote-config';

import type { Message as DocsMessage } from '@/types/ai-docs';
import type { UIMessage } from '@/types/chat';

export interface ChatErrorProps {
  error: string | null;
  lastMessage: UIMessage | DocsMessage;
  regenerateMessage: (messageId: string, modelInfo: Model) => void;
}
