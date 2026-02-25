import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

export const checkboxVariants = cva(
  'peer shrink-0 bg-fill border-2 border-tertiary hover:border-tertiary-hover hover:bg-fill-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:border-tertiary-hover focus-visible:ring-tertiary-hover disabled:cursor-not-allowed disabled:bg-fill-disabled disabled:border-tertiary-disabled data-[state=checked]:bg-fill-inverse data-[state=checked]:border-none data-[state=checked]:text-inverse data-[state=checked]:hover:bg-fill-inverse-hover data-[state=checked]:focus-visible:ring-brand data-[state=checked]:disabled:bg-fill-inverse-disabled data-[state=indeterminate]:border-none data-[state=indeterminate]:bg-fill-inverse data-[state=indeterminate]:hover:bg-fill-inverse-hover data-[state=indeterminate]:focus-visible:bg-fill-inverse-hover data-[state=indeterminate]:focus-visible:ring-inverse-hover data-[state=indeterminate]:text-inverse data-[state=indeterminate]:disabled:bg-fill-inverse-disabled transition-all duration-500',
  {
    variants: {
      size: {
        sm: 'xs size-3 text-label-xs rounded',
        md: 'md size-[14px] text-label-sm rounded',
        lg: 'lg size-4 text-label-md rounded',
        xl: 'lg size-5 text-label-lg rounded-md',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export type CheckboxVariantsProp = VariantProps<typeof checkboxVariants>;
