import type { CitationMessage } from '@/types/chat';

import { create } from 'zustand';

interface ChatMediaCarouselStoreState {
  items: CitationMessage[];
  index: number;
  type: 'video' | 'image';
}

interface ChatMediaCarouselStoreActions {
  setItems: (items: CitationMessage[]) => void;
  setType: (type: 'video' | 'image') => void;
  setIndex: (index: number) => void;
}

type ChatMediaCarouselStore = ChatMediaCarouselStoreState &
  ChatMediaCarouselStoreActions;

export const useChatMediaCarouselStore = create<ChatMediaCarouselStore>(
  (set) => ({
    items: [],
    index: -1,
    type: 'video',
    setItems: (items: CitationMessage[]) => set({ items }),
    setIndex: (index: number) => set({ index }),
    setType: (type: 'video' | 'image') => set({ type }),
  })
);
