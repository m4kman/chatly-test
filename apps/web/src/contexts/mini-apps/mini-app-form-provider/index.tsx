import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import type z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form } from '@repo/ui/form';

import { useRef } from 'react';
import { useForm, useFormContext } from 'react-hook-form';
import {
  generateMiniAppFormDefaultValues,
  generateMiniAppFormSchema,
} from '@/utils/mini-apps';

import { useMiniAppContext } from '../mini-app-provider';

export type MiniAppFormSchemaType = z.infer<
  ReturnType<typeof generateMiniAppFormSchema>
>;

export const MiniAppFormProvider: FC<PropsWithChildren> = ({ children }) => {
  const { formUIConfig } = useMiniAppContext();
  const schema = generateMiniAppFormSchema(formUIConfig);

  const formhook = useForm({
    resolver: zodResolver(schema),
    defaultValues: generateMiniAppFormDefaultValues({
      formUIConfig,
    }),
    mode: 'onChange',
  });
  return <Form {...formhook}>{children}</Form>;
};

export const useMiniAppFormContext = () => {
  const formHook = useFormContext<MiniAppFormSchemaType>();
  const formHookRef = useRef(formHook);
  if (!formHook) {
    throw new Error(
      'useMiniAppFormContext must be used within MiniAppFormProvider'
    );
  }
  // ! fix this
  // eslint-disable-next-line react-hooks/refs
  return { formHook, formHookRef: formHookRef.current };
};
