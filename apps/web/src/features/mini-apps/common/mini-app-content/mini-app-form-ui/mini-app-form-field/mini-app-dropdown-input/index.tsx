import type { FC } from 'react';

import type { MiniAppDropdownInput as MiniAppDropdownInputType } from '@/types/strapi/mini-apps';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuIcon,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@repo/ui/form';
import { ScrollArea, ScrollBar } from '@repo/ui/scroll-area';
import { useMiniAppFormContext } from '@/contexts/mini-apps/mini-app-form-provider';

import { COLUMN_SPAN_CLASSES } from '../mini-app-form-field.constants';

interface MiniAppDropdownInputProps {
  formField: MiniAppDropdownInputType;
}

export const MiniAppDropdownInput: FC<MiniAppDropdownInputProps> = ({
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
              'flex h-fit w-full flex-col items-start space-y-1.5',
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
            <FormControl>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex w-full flex-1 p-3">
                  <p className="text-body-sm font-normal text-secondary">
                    {field.value as string}
                  </p>
                  <DropdownMenuIcon className="stroke-[0.5] text-secondary" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-(--radix-dropdown-menu-trigger-width) overflow-hidden">
                  <ScrollArea
                    className="flex h-full max-h-[224px] flex-col"
                    scrollHideDelay={0}
                    type="always"
                    data-lenis-prevent
                  >
                    {formField.options.map((option) => (
                      <DropdownMenuItem
                        key={`${formField.name}-dropdown-menu-item-${option}`}
                        onClick={() => {
                          field.onChange(option);
                        }}
                      >
                        {option}
                      </DropdownMenuItem>
                    ))}
                    <ScrollBar orientation="vertical" className="w-1" />
                  </ScrollArea>
                </DropdownMenuContent>
              </DropdownMenu>
            </FormControl>
            <FormMessage className="transition-all duration-300" />
          </FormItem>
        );
      }}
    />
  );
};
