import { useMutation } from '@tanstack/react-query';

import { toast } from '@/components/toast';
import { forgetPassword } from '@/services/auth-services/user';
import { useUserStoreContext } from '@/stores/user-store';
import { extractHTTPClientErrorMessage } from '@/utils/error';

export const useForgetPassword = () => {
  const email = useUserStoreContext((state) => state.user?.email);
  return useMutation({
    mutationFn: () => {
      if (!email) throw new Error('Email is required');
      return forgetPassword({ email });
    },
    onSuccess: () => {
      toast.success(
        'A password change confirmation email has been sent. Please check your inbox.',
        {
          crossable: true,
        }
      );
    },
    onError: (error) => {
      toast.error(extractHTTPClientErrorMessage(error));
    },
  });
};
