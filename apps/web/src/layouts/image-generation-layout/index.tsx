'use client';

import type { FC } from 'react';

import { ImageGenerationFormProvider } from '@/contexts/image-generation-form-context';
import { ImageGeneration } from '@/features/image-generation';
import { ImageGenerationCustomDashboard } from '@/features/image-generation/image-gen-custom-dashboard';
import { useUtmModel } from '@/hooks/use-utm-model';

export const ImageGenerationLayout: FC = () => {
  const { isUtmModelFlow } = useUtmModel();
  return (
    <ImageGenerationFormProvider>
      {isUtmModelFlow ? (
        <ImageGenerationCustomDashboard />
      ) : (
        <ImageGeneration />
      )}
    </ImageGenerationFormProvider>
  );
};
