import { useMutation } from '@tanstack/react-query';
import { generateImagineHash } from '@/services/auth-services/auth';

export const useGenerateImagineHash = () => {
  return useMutation({
    mutationFn: generateImagineHash,
  });
};
