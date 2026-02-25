'use client';

import type { FC } from 'react';
import type {
  DropDownMenuContentVariantsProp,
  DropDownMenuItemVariantsProp,
  DropDownMenuTriggerVariantsProp,
} from './dropdown-menu.utils';

import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuIcon,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '.';

export interface DropdownMenuTemplateProps {
  options: {
    value: string;
  }[];
  placeholder: string;
  triggerSizes: DropDownMenuTriggerVariantsProp['size'];
  triggerVariant: DropDownMenuTriggerVariantsProp['variant'];
  contentSizes: DropDownMenuContentVariantsProp['size'];
  itemSizes?: DropDownMenuItemVariantsProp['size'];
  disabled: boolean;
}

export const DropdownMenuTemplate: FC<DropdownMenuTemplateProps> = ({
  options,
  triggerSizes,
  triggerVariant,
  contentSizes,
  itemSizes,
  disabled,
  placeholder,
}) => {
  const [selectedValue, setSelectedValue] = useState<string | null>(null);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="w-[320px]"
        size={triggerSizes}
        variant={triggerVariant}
        disabled={disabled}
        data-placeholder={!selectedValue ? '' : undefined}
      >
        {selectedValue ?? placeholder ?? 'Open'}
        <DropdownMenuIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        size={contentSizes}
        className="w-[320px]"
        aria-disabled={disabled}
      >
        {options.map(({ value }) => (
          <DropdownMenuItem
            key={value}
            size={itemSizes}
            onSelect={() => setSelectedValue(value)}
          >
            {value}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
