import type { FeatureList } from '@repo/constants/features';

import type { Dispatch, SetStateAction } from 'react';
import type { Chat, Counts } from '@/types/chat-history';

export interface ChatHistoryContextState {
  chatHistory: Chat[];
  isLoading: boolean;
  syncUnifiedChatHistory: () => void;
  syncFeatureChatHistory: (feature: FeatureList) => void;
  selectedChatId: string | null;
  setSelectedChatId: (id: string | null) => void;
  counts?: Counts;
  isDuplicating: boolean;
  setIsDuplicating: (isDuplicating: boolean) => void;
  selectedIds: string[];
  setSelectedIds: Dispatch<SetStateAction<string[]>>;
}
