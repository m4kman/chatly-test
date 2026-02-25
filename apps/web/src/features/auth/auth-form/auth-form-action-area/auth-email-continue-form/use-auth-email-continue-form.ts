import type { SubmitHandler } from 'react-hook-form';
import type { AuthSchemaType } from '@/schemas/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useSearchParams } from 'next/navigation';

import { useForm, useWatch } from 'react-hook-form';
import { AUTH_SLUGS } from '@/constants/auth';
import { AuthSchema, AuthSchemaKeys } from '@/schemas/auth';
import { handleAuthRedirect } from '@/utils/auth/navigation';

export const useAuthEmailContinueForm = () => {
  const searchParams = useSearchParams();

  const formHook = useForm<AuthSchemaType>({
    resolver: zodResolver(AuthSchema),
    defaultValues: {
      [AuthSchemaKeys.EMAIL]: '',
    },
  });

  const watchEmail = useWatch({
    control: formHook.control,
    name: AuthSchemaKeys.EMAIL,
    defaultValue: '',
  });

  const isBtnDisabled = !(watchEmail?.length > 0);

  const redirect =
    searchParams.get(SEARCH_PARAM_KEYS.REDIRECT) ?? ABSOLUTE_ROUTES.ROOT;

  const onSubmit: SubmitHandler<AuthSchemaType> = ({ email }) => {
    handleAuthRedirect({
      slug: AUTH_SLUGS.SIGN_IN,
      redirect,
      isCompleteRedirectUrl: false,
      email,
    });
  };

  return {
    formHook,
    isBtnDisabled,
    onSubmit,
  };
};
