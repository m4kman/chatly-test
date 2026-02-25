'use client';

import type { ComponentPropsWithoutRef, ComponentRef } from 'react';
import type { CheckboxVariantsProp } from './checkbox.utils';
import { CheckIcon } from '@repo/icons/check';
import { MinusIcon } from '@repo/icons/minus';
import { cn } from '@repo/ui/cn';

import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import { CHECKBOX_STATE } from './checkbox.constants';
import { checkboxVariants } from './checkbox.utils';

const Checkbox = ({
  ref,
  className,
  checked,
  size,
  ...props
}: ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> &
  CheckboxVariantsProp & {
    ref?: React.RefObject<ComponentRef<typeof CheckboxPrimitive.Root> | null>;
  }) => {
  return (
    <CheckboxPrimitive.Root
      ref={ref}
      className={cn(
        checkboxVariants({
          className,
          size,
        })
      )}
      {...props}
      checked={checked}
    >
      <CheckboxPrimitive.Indicator
        className={cn('flex items-center justify-center text-current')}
      >
        {checked === 'indeterminate' ? (
          <MinusIcon className="stroke-current stroke-[1.5] in-[.lg]:size-4 in-[.md]:size-3.5 in-[.sm]:size-3 in-[.xs]:size-2.5" />
        ) : (
          <CheckIcon className="stroke-current stroke-[1.5] in-[.lg]:size-4 in-[.md]:size-3.5 in-[.sm]:size-3 in-[.xs]:size-2.5" />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
};
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox, CHECKBOX_STATE };
