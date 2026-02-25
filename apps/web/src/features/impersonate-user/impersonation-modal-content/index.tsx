import type { ImpersonateUserSchemaType } from '@/schemas/impersonation';
import type { ImpersonateUserPayload } from '@/services/auth-services/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { Button } from '@repo/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuIcon,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@repo/ui/form';

import Cookies from 'js-cookie';
import { useCallback, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Input } from '@/components/input';
import { toast } from '@/components/toast';
import { useImpersonateUser } from '@/hooks/auth/impersonate/use-impersonate-user';
import {
  ImpersonateUserSchema,
  ImpersonationUserKeys,
} from '@/schemas/impersonation';

import { extractHTTPClientErrorMessage } from '@/utils/error';
import {
  IMPERSONATE_USER_TYPE_LABELS,
  IMPERSONATE_USER_TYPES,
} from '../impersonate-user.constant';

export const ImpersonationModalContent = () => {
  const [isLoading, setIsLoading] = useState(false);
  const formHook = useForm<ImpersonateUserSchemaType>({
    resolver: zodResolver(ImpersonateUserSchema),
    defaultValues: {
      item: '',
      type: IMPERSONATE_USER_TYPES.EMAIL,
    },
  });

  const { mutate: impersonateUser } = useImpersonateUser();

  const watchType = useWatch({
    control: formHook.control,
    name: ImpersonationUserKeys.TYPE,
  });

  const onSubmitForm = useCallback(
    async (data: ImpersonateUserSchemaType) => {
      setIsLoading(true);
      let args: ImpersonateUserPayload;

      const bearerToken = Cookies.get(COOKIE_KEYS.TOKEN);

      if (!bearerToken) {
        toast.error('No bearer token found');
        setIsLoading(false);
        return;
      }

      switch (data.type) {
        case IMPERSONATE_USER_TYPES.EMAIL:
          args = { bearerToken, email: data.item };
          break;
        case IMPERSONATE_USER_TYPES.USER_ID:
          args = { bearerToken, userId: data.item };
          break;
        case IMPERSONATE_USER_TYPES.STRIPE_CUSTOMER_ID:
          args = { bearerToken, stripeCustomerId: data.item };
          break;
        default:
          toast.error('Invalid type');
          setIsLoading(false);
          return;
      }

      impersonateUser(args, {
        onSuccess: (response) => {
          // Expire in 30 minutes
          const token =
            response.code === 'success'
              ? response.data.result.sessionToken
              : null;
          if (!token) {
            toast.error('Failed to impersonate user');
            setIsLoading(false);
            return;
          }

          const expirationDate = new Date(Date.now() + 30 * 60 * 1000);
          Cookies.set(COOKIE_KEYS.IMPERSONATE_USER_TOKEN, token, {
            expires: expirationDate,
          });
          localStorage.removeItem(LOCAL_STORAGE_KEYS.ORGANIZATION_ID);
          toast.success('Impersonation started');

          window.location.reload();
        },
        onError: (error) => {
          toast.error(extractHTTPClientErrorMessage(error));
          setIsLoading(false);
        },
      });
    },
    [impersonateUser]
  );

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={formHook.handleSubmit(onSubmitForm)}
    >
      <Form {...formHook}>
        <FormField
          control={formHook.control}
          name={ImpersonationUserKeys.TYPE}
          render={({ field }) => {
            return (
              <FormItem className="flex flex-col gap-1.5">
                <FormLabel>Select type of login</FormLabel>
                <FormControl>
                  <DropdownMenu
                    onOpenChange={(open) => {
                      if (!open) {
                        field.onBlur();
                      }
                    }}
                  >
                    <DropdownMenuTrigger className="w-full">
                      <p className="text-body-sm font-normal text-primary">
                        {IMPERSONATE_USER_TYPE_LABELS[field.value]}
                      </p>
                      <DropdownMenuIcon className="stroke-[0.5] text-primary" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-full">
                      <DropdownMenuItem
                        onClick={() =>
                          field.onChange(IMPERSONATE_USER_TYPES.EMAIL)
                        }
                      >
                        {
                          IMPERSONATE_USER_TYPE_LABELS[
                            IMPERSONATE_USER_TYPES.EMAIL
                          ]
                        }
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          field.onChange(IMPERSONATE_USER_TYPES.USER_ID)
                        }
                      >
                        {
                          IMPERSONATE_USER_TYPE_LABELS[
                            IMPERSONATE_USER_TYPES.USER_ID
                          ]
                        }
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          field.onChange(
                            IMPERSONATE_USER_TYPES.STRIPE_CUSTOMER_ID
                          )
                        }
                      >
                        {
                          IMPERSONATE_USER_TYPE_LABELS[
                            IMPERSONATE_USER_TYPES.STRIPE_CUSTOMER_ID
                          ]
                        }
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </FormControl>
                <FormMessage />
              </FormItem>
            );
          }}
        />
        <FormField
          control={formHook.control}
          name={ImpersonationUserKeys.ITEM}
          render={({ field }) => {
            return (
              <FormItem className="flex flex-col gap-1.5">
                <FormLabel>
                  Enter {IMPERSONATE_USER_TYPE_LABELS[watchType]}
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder={`Enter ${IMPERSONATE_USER_TYPE_LABELS[watchType]}`}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            );
          }}
        />
      </Form>

      <Button type="submit" disabled={isLoading}>
        Impersonate
      </Button>
    </form>
  );
};
