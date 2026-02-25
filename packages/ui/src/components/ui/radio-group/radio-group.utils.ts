import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

export const radioGroupVariants = cva(
  'aspect-square flex items-center justify-center bg-transparent hover:bg-fill-hover text-inverse hover:text-inverse-hover data-[state=unchecked]:hover:border-tertiary-hover disabled:text-inverse-disabled rounded-full border-2 border-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-tertiary-hover focus-visible:border-tertiary-hover disabled:cursor-not-allowed disabled:bg-fill-disabled disabled:border-tertiary-disabled data-[state=checked]:border-inverse data-[state=checked]:focus-visible:ring-inverse-hover data-[state=checked]:focus-visible:border-inverse-hover data-[state=checked]:hover:border-inverse-hover focus-visible:ring-offset-2 data-[state=checked]:disabled:border-inverse-disabled transition-all duration-300 disabled:hover:border-tertiary-disabled',
  {
    variants: {
      size: {
        sm: 'sm size-4 text-body-sm gap-1 data-[state=checked]:border-[5px]',
        md: 'md size-5 text-body-md gap-1.5 data-[state=checked]:border-[6px]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export type RadioGroupVariantsProp = VariantProps<typeof radioGroupVariants>;
