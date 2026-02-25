'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import type { PromptBoxSchemaType } from '@/schemas/prompt-box';
import { zodResolver } from '@hookform/resolvers/zod';

import { FormProvider, useForm, useFormContext } from 'react-hook-form';
import { PromptBoxSchema, PromptBoxSchemaKeys } from '@/schemas/prompt-box';

export const DocsChatFormProvider: FC<PropsWithChildren> = ({ children }) => {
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

export const useDocsChatFormContext = () => {
  const context = useFormContext<PromptBoxSchemaType>();

  if (!context) {
    throw new Error(
      'useDocsChatFormContext must be used within DocsChatFormProvider'
    );
  }

  return context;
};
