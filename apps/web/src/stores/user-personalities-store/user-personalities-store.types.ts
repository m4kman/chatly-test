import type { UserPersonality } from '@/services/user/user-service.types';

export interface UserPersonalitiesState {
  selectedPersonality: UserPersonality | null;
  allPersonalities: UserPersonality[] | null;
  setSelectedPersonality: (personality: UserPersonality | null) => void;
  setAllPersonalities: (personalities: UserPersonality[] | null) => void;
}
