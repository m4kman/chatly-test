import { create } from 'zustand';

interface SourcesPanelStore {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  messageId: string;
  setMessageId: (id: string) => void;
}

export const useSourcesPanelStore = create<SourcesPanelStore>((set) => ({
  isOpen: false,
  messageId: '',
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  setMessageId: (id: string) => set({ messageId: id }),
}));
