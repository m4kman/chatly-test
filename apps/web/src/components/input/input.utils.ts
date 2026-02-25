import { cva } from 'class-variance-authority';

export const inputBaseClasses = {
  'without-slot':
    'placeholder-tertiary bg-transparent focus-within:ring-0 hover:placeholder-primary disabled:placeholder-disabled block w-full align-middle text-tertiary ring-inset transition duration-500 placeholder:transition-colors placeholder:duration-500 hover:border-secondary-hover hover:text-primary focus:text-primary disabled:pointer-events-none disabled:text-disabled',
  'with-slot':
    'placeholder-tertiary bg-transparent focus-within:!placeholder-tertiary border-none focus:ring-0 hover:placeholder-primary text-primary w-full flex-1 p-0 outline-none transition-colors duration-500 placeholder:transition-colors placeholder:duration-500 aria-disabled:text-disabled aria-disabled:placeholder-disabled disabled:pointer-events-none aria-disabled:pointer-events-none disabled:text-disabled disabled:placeholder-disabled',
  root: 'bg-transparent text-primary hover:border-secondary-hover aria-disabled:text-disabled aria-disabled:placeholder-disabled flex w-full flex-row items-center gap-2  align-middle ring-inset transition duration-500 disabled:pointer-events-none aria-disabled:pointer-events-none group',
};

export const inputBaseVariants = cva(
  'border placeholder:text-tertiary text-primary aria-[invalid=true]:border-critical',
  {
    variants: {
      size: {
        sm: 'h-7 py-1.5 px-2 rounded-[10px] text-label-sm gap-1 [&>svg]:size-[14px] [&>svg]:stroke-1',
        md: 'h-8 px-2.5 py-1.5 rounded-xl text-label-md gap-1.5 [&>svg]:size-4 [&>svg]:stroke-1',
        lg: 'h-10 py-2.5 px-3 rounded-2xl text-label-lg gap-2 [&>svg]:size-[18px] [&>svg]:stroke-1',
        xl: 'h-12 py-2.5 px-3.5 rounded-[18px] text-label-xl gap-2 [&>svg]:size-5 [&>svg]:stroke-1',
      },
      variant: {
        primary:
          'border-secondary hover:border-secondary-hover focus-within:border-inverse focus-visible:border-inverse disabled:border-secondary-disabled disabled:text-disabled',
        secondary:
          'border-tertiary hover:border-tertiary-hover focus-within:border-inverse focus-visible:border-inverse disabled:border-tertiary-disabled disabled:text-disabled',
      },
    },
    defaultVariants: {
      size: 'md',
      variant: 'primary',
    },
  }
);
