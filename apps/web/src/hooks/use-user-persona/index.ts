import { useMutation, useQuery } from '@tanstack/react-query';

import { getUserPersona, updateUserPersona } from '@/services/persona';

import { UserQueryKeys } from './use-user-persona.types';

export const useUpdateUserPersona = () => {
  return useMutation({
    mutationFn: updateUserPersona,
  });
};

export const useGetUserPersona = () => {
  return useQuery({
    queryKey: [UserQueryKeys.GET_USER_PERSONA],
    queryFn: async () => {
      const data = await getUserPersona();

      if (data.code === 'success') return data.data.result;
      return null;
    },
  });
};
