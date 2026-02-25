import type { KeyboardEvent } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { z } from 'zod';
import type { FormSchema } from '../doc-floating-actions.types';
import { CrossIcon } from '@repo/icons/cross';
import { SparkleIcon } from '@repo/icons/sparkle-icon';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { Form, FormField } from '@repo/ui/form';

import { Input } from '@/components/input';

export const FloatingPromptInput = ({
  formHook,
  onSubmit,
  hasPrompt,
}: {
  formHook: UseFormReturn<z.infer<typeof FormSchema>>;
  onSubmit: (data: z.infer<typeof FormSchema>) => void;
  hasPrompt: boolean;
}) => {
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      formHook.handleSubmit(onSubmit)();
    }
  };

  return (
    <div className="flex w-full items-center pl-2">
      <SparkleIcon className="size-5 stroke-[1.2px]" />
      <Form {...formHook}>
        <form className="w-full">
          <FormField
            control={formHook.control}
            name="prompt"
            render={({ field }) => (
              <Input
                placeholder="What do you want to edit?"
                className="grow border-0 text-primary ring-0 hover:placeholder:text-tertiary focus:border-inverse"
                {...field}
                onKeyDown={(event) => {
                  handleKeyDown(event);
                }}
              />
            )}
          />
        </form>
      </Form>
      <Button
        variant="ghost"
        size="xs"
        shape="pill"
        onClick={() => formHook.reset()}
        className={cn('invisible', hasPrompt && 'visible')}
      >
        <CrossIcon className="size-5" />
      </Button>
    </div>
  );
};
