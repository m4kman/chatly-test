import { useMutation } from '@tanstack/react-query';

import { updateUserFlag } from '@/services/user-based-flag-services';
import { useUserBasedFlagsStoreContext } from '@/stores/user-based-flag-store';

export const useUpdateUserFlag = () => {
  const setFlag = useUserBasedFlagsStoreContext((state) => state.setFlag);

  return useMutation({
    mutationFn: updateUserFlag,
    onSuccess: (_data, { name, status }) => {
      setFlag(name, status);
    },
  });
};
