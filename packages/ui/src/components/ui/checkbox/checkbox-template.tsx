'use client';

import type { FC } from 'react';
import type { CheckboxVariantsProp } from './checkbox.utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from '@repo/ui/cn';

import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Checkbox } from '.';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from '../form';

interface CheckboxTemplateProps {
  size: CheckboxVariantsProp['size'];
  disabled: boolean;
  label: string;
  hint: string;
}

const FormSchema = z.object({
  mobile: z
    .union([z.boolean(), z.literal('indeterminate')])
    .default('indeterminate')
    .optional(),
});

export const CheckboxTemplate: FC<CheckboxTemplateProps> = ({
  size,
  disabled,
  label,
  hint,
}) => {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      mobile: 'indeterminate',
    },
  });

  return (
    <Form {...form}>
      <form className="space-y-6">
        <FormField
          control={form.control}
          name="mobile"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-y-0 space-x-3 p-4">
              <FormControl>
                <Checkbox
                  className="mt-1"
                  size={size}
                  disabled={disabled}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel
                  className={cn('font-medium', {
                    'text-body-sm': size === 'sm',
                    'text-body-md': size === 'md',
                    'text-body-lg': size === 'lg',
                    'text-body-xl': size === 'xl',
                  })}
                >
                  {label}
                </FormLabel>
                <FormDescription>{hint}</FormDescription>
              </div>
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
};
