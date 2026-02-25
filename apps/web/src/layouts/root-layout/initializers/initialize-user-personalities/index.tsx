'use client';

import { useEffect } from 'react';

import { useGetUserPersonalities } from '@/hooks/user-personalities';
import { useUserPersonalitiesStore } from '@/stores/user-personalities-store';
import { useUserStoreContext } from '@/stores/user-store';

export const InitializeUserPersonalities = () => {
  const user = useUserStoreContext((state) => state.user);
  const setSelectedPersonality = useUserPersonalitiesStore(
    (state) => state.setSelectedPersonality
  );
  const setAllPersonalities = useUserPersonalitiesStore(
    (state) => state.setAllPersonalities
  );
  const { data: userPersonalities, isLoading: isLoadingPersonalities } =
    useGetUserPersonalities();

  useEffect(() => {
    if (userPersonalities && !isLoadingPersonalities) {
      setAllPersonalities(userPersonalities.preferences);

      const selectedPersonality = userPersonalities?.preferences?.find(
        (personality) => personality.id === user?.settings.selectedPersonality
      );
      if (selectedPersonality) {
        setSelectedPersonality(selectedPersonality);
      }
    }
  }, [
    userPersonalities,
    isLoadingPersonalities,
    user,
    setAllPersonalities,
    setSelectedPersonality,
  ]);

  return null;
};
