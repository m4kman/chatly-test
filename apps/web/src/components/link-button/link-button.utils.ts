import { buttonBase } from '@repo/utils/base-button';
import { cva } from 'class-variance-authority';

const variant = {
  primary:
    'text-primary hover:text-secondary active:text-secondary focus-visible:ring-inverse disabled:text-disabled',
  secondary:
    'text-tertiary hover:text-primary active:text-primary focus-visible:ring-tertiary-hover disabled:text-tertiary-disabled',
  brand:
    'text-brand hover:text-brand-hover active:text-brand-hover focus-visible:ring-brand disabled:text-disabled',
  none: '',
};

const size = {
  xs: 'rounded-lg text-label-sm [&>svg]:size-[14px] [&>svg]:stroke-1 gap-1',
  sm: 'rounded-[10px] text-label-md [&>svg]:size-4 [&>svg]:stroke-[1.2px] gap-1.5',
  md: 'rounded-[10px] text-label-lg [&>svg]:size-[18px] [&>svg]:stroke-[1.5px] gap-2',
  lg: 'rounded-xl text-label-xl [&>svg]:size-5 [&>svg]:stroke-[1.5px] gap-2',
  none: '',
};

export const linkButtonVariants = cva(
  [
    buttonBase(),
    'text-label-md flex items-center gap-1 font-medium focus-visible:ring-2 focus-visible:ring-offset-0',
  ],
  {
    variants: {
      variant,
      size,
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);
