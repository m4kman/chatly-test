'use client';

import { useUserStoreContext } from '@/stores/user-store';

import { useHandleGlobalModalParams } from './hooks/use-handle-global-modal-params';
import { useHandleOnboardingModal } from './hooks/use-handle-onboarding-modal';
import { useHandleProModal } from './hooks/use-handle-pro-modal';

export const useGlobalModals = () => {
  const user = useUserStoreContext((state) => state.user);
  useHandleGlobalModalParams();
  useHandleProModal();
  useHandleOnboardingModal();

  return { user };
};
