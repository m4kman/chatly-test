import { useCallback } from 'react';

import {
  useGetUserPersona,
  useUpdateUserPersona,
} from '@/hooks/use-user-persona';

export const useImageGenTouchpointPersona = () => {
  const {
    data: personaInfo,
    isLoading: isPersonaInfoLoading,
    refetch: refetchPersonaInfo,
  } = useGetUserPersona();
  const { mutateAsync: updateUserPersona } = useUpdateUserPersona();

  const storeImageGenTouchPoints = useCallback(
    async (touchpointIds: string[]) => {
      await updateUserPersona({
        ...(personaInfo?.persona ?? {}),
        imageGenTouchpoints: {
          hasInteracted: false,
          ids: touchpointIds,
        },
      });

      await refetchPersonaInfo();
    },
    [personaInfo, updateUserPersona, refetchPersonaInfo]
  );

  const registerUserInteraction = useCallback(async () => {
    await updateUserPersona({
      ...(personaInfo?.persona ?? {}),
      imageGenTouchpoints: {
        hasInteracted: true,
        ids: [],
      },
    });

    await refetchPersonaInfo();
  }, [personaInfo, updateUserPersona, refetchPersonaInfo]);

  return {
    personaInfo,
    isPersonaInfoLoading,
    storeImageGenTouchPoints,
    registerUserInteraction,
  };
};
