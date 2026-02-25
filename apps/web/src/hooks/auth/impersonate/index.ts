import { useUserStoreContext } from '@/stores/user-store';

export const useUserImpersonation = () => {
  const user = useUserStoreContext((state) => state.user);

  return {
    isUserAdmin: user?.isAdmin ?? false,
    isUserImpersonated: user?.isImpersonated ?? false,
  };
};
