import type { FC } from 'react';
import { InfoIcon } from '@repo/icons/info';
import { Button } from '@repo/ui/button';
import { Form, FormControl, FormField, FormItem } from '@repo/ui/form';

import { Input } from '@/components/input';
import { useIsDesktopExtraLarge } from '@/hooks/media-query';
import { AuthSchemaKeys } from '@/schemas/auth';

import { useAuthEmailContinueForm } from './use-auth-email-continue-form';

export const AuthEmailContinueForm: FC = () => {
  const { formHook, isBtnDisabled, onSubmit } = useAuthEmailContinueForm();

  const isDesktopExtraLarge = useIsDesktopExtraLarge();
  return (
    <div className="w-full">
      <Form {...formHook}>
        <form
          className="flex w-full flex-col items-center"
          onSubmit={formHook.handleSubmit(onSubmit)}
        >
          <FormField
            control={formHook.control}
            name={AuthSchemaKeys.EMAIL}
            render={({ field }) => (
              <FormItem className="w-full space-y-1">
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Email address"
                    size="xl"
                    className="peer rounded-full"
                  />
                </FormControl>
                <div className="invisible flex items-center gap-1 text-critical peer-aria-invalid:visible">
                  <InfoIcon className="size-4" />
                  <span className="text-label-xs">
                    Please enter a valid email address
                  </span>
                </div>
              </FormItem>
            )}
          />

          <Button
            disabled={isBtnDisabled}
            type="submit"
            size={isDesktopExtraLarge ? 'xl' : 'lg'}
            shape="pill"
            className="w-full text-label-xl font-medium"
            variant="secondary"
          >
            Continue with Email
          </Button>
        </form>
      </Form>
    </div>
  );
};
