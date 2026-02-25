'use client';

import { useMutation } from '@tanstack/react-query';

import { impersonateUser } from '@/services/auth-services/auth';

export const useImpersonateUser = () => {
  return useMutation({
    mutationFn: impersonateUser,
  });
};
