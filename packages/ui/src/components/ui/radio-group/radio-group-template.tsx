'use client';

import type { FC } from 'react';
import type { RadioGroupVariantsProp } from './radio-group.utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { z } from 'zod';
import { RadioGroup, RadioGroupItemWithLabel } from '.';
import { Button } from '../button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '../form';

interface RadioGroupTemplateProps {
  size: RadioGroupVariantsProp['size'];
  label: string;
  disabled: boolean;
  hint: string;
}
const FormSchema = z.object({
  type: z.enum(['all', 'mentions', 'none']),
});

export const RadioGroupTemplate: FC<RadioGroupTemplateProps> = ({
  size,
  disabled,
  hint,
}) => {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });

  return (
    <Form {...form}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
        className="w-2/3 space-y-6"
      >
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem className="w-[300px] space-y-3">
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col space-y-3"
                >
                  <RadioGroupItemWithLabel
                    value="all"
                    size={size}
                    disabled={disabled}
                    label="All new messages"
                    hint={hint}
                  />
                  <RadioGroupItemWithLabel
                    value="mentions"
                    size={size}
                    disabled={disabled}
                    label="Direct messages and mentions"
                    hint={hint}
                  />
                  <RadioGroupItemWithLabel
                    value="none"
                    size={size}
                    disabled={disabled}
                    label="Nothing"
                    hint={hint}
                  />
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
};
