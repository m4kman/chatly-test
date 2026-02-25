import type { OnboardingModalFeature } from '@repo/types/remote-config';
import { create } from 'zustand';

interface OnboardingModalStoreState {
  onboardingModal: OnboardingModalFeature | null;
}

interface OnboardingModalStoreActions {
  setOnboardingModal: (
    onboardingModal: OnboardingModalFeature | null
  ) => void;
  clearOnboardingModal: () => void;
}

type OnboardingModalStore = OnboardingModalStoreState &
  OnboardingModalStoreActions;

export const useOnboardingModalStore = create<OnboardingModalStore>((set) => ({
  onboardingModal: null,
  setOnboardingModal: (onboardingModal) => set({ onboardingModal }),
  clearOnboardingModal: () => set({ onboardingModal: null }),
}));
