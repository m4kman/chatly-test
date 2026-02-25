import type { UserPersonalitiesState } from './user-personalities-store.types';

import { create } from 'zustand';

export const useUserPersonalitiesStore = create<UserPersonalitiesState>()(
  (set) => ({
    selectedPersonality: null,
    allPersonalities: [],
    setSelectedPersonality: (personality) =>
      set({ selectedPersonality: personality }),
    setAllPersonalities: (personalities) =>
      set({ allPersonalities: personalities }),
  })
);
