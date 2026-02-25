'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import type { PromptBoxSchemaType } from '@/schemas/prompt-box';
import { zodResolver } from '@hookform/resolvers/zod';

import { FormProvider, useForm, useFormContext } from 'react-hook-form';
import { PromptBoxSchema, PromptBoxSchemaKeys } from '@/schemas/prompt-box';

export const ImageGenerationFormProvider: FC<PropsWithChildren> = ({
  children,
}) => {
  const formHook = useForm<PromptBoxSchemaType>({
    resolver: zodResolver(PromptBoxSchema),
    defaultValues: {
      [PromptBoxSchemaKeys.PROMPT]: '',
      [PromptBoxSchemaKeys.FILES]: [],
    },
    mode: 'onChange',
  });

  return <FormProvider {...formHook}>{children}</FormProvider>;
};

export const useImageGenerationFormContext = () => {
  const context = useFormContext<PromptBoxSchemaType>();

  if (!context) {
    throw new Error(
      'useImageGenerationFormContext must be used within ImageGenerationFormProvider'
    );
  }

  return context;
};
