import type { FC, ReactNode } from 'react';

import type { InputBaseVariantsProp } from '@/components/input/input.types';

import { Input } from '.';

export interface InputTemplateProps {
  startSlot?: ReactNode | null;
  endSlot?: ReactNode | null;
  disabled?: boolean;
  placeholder?: string;
  triggerSizes: InputBaseVariantsProp['size'];
}

export const InputTemplate: FC<InputTemplateProps> = ({
  startSlot = null,
  endSlot = null,
  disabled = false,
  placeholder = 'Placeholder',
  triggerSizes,
}) => {
  return (
    <div className="w-[300px]">
      <Input
        startSlot={startSlot}
        endSlot={endSlot}
        disabled={disabled}
        placeholder={placeholder}
        size={triggerSizes}
        containerProps={{
          className: 'w-[300px]',
          'aria-disabled': disabled,
        }}
      />
    </div>
  );
};
