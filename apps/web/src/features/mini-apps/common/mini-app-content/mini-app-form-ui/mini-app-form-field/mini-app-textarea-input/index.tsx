import type { FC } from 'react';
import type { MiniAppTextAreaInput as MiniAppTextAreaInputType } from '@/types/strapi/mini-apps';

import { cn } from '@repo/ui/cn';
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@repo/ui/form';
import TextareaAutosize from 'react-textarea-autosize';
import { useMiniAppFormContext } from '@/contexts/mini-apps/mini-app-form-provider';

import { COLUMN_SPAN_CLASSES } from '../mini-app-form-field.constants';

interface MiniAppTextareaInputProps {
  formField: MiniAppTextAreaInputType;
}

export const MiniAppTextareaInput: FC<MiniAppTextareaInputProps> = ({
  formField,
}) => {
  const { formHook } = useMiniAppFormContext();

  return (
    <FormField
      control={formHook.control}
      name={formField.name}
      render={({ field }) => {
        return (
          <FormItem
            className={cn(
              'flex h-full min-h-0 w-full flex-1 flex-col items-start space-y-1.5',
              `col-span-12`,
              COLUMN_SPAN_CLASSES[formField.colSpan]
            )}
          >
            <FormLabel
              htmlFor={formField.name}
              className="text-label-md font-normal text-secondary"
            >
              {formField.label}
            </FormLabel>
            <FormControl className="relative flex h-full min-h-0 flex-1">
              <TextareaAutosize
                id={formField.name}
                rows={formField.rows}
                cols={formField.cols}
                wrap={formField.wrap}
                maxLength={formField.maxLength ?? undefined}
                minLength={formField.minLength ?? undefined}
                placeholder={formField.placeholder ?? undefined}
                {...field}
                onChange={(e) => {
                  field.onChange(e);
                }}
                value={typeof field.value === 'string' ? field.value : ''}
                className="scrollbar-minimal relative size-full resize-none rounded-2xl border border-secondary bg-transparent px-3.5 py-3 text-label-lg text-primary placeholder:text-tertiary focus:border-secondary focus:ring-0 focus:outline-none tablet:text-label-md"
              />
            </FormControl>
            <FormDescription className="flex w-full items-center justify-end">
              <span className="text-body-xs text-tertiary">
                {(field.value as string).length} / {formField.maxLength}
              </span>
            </FormDescription>
            <FormMessage className="transition-all duration-300" />
          </FormItem>
        );
      }}
    />
  );
};
