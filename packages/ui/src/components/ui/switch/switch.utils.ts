import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

export const switchVariants = cva(
  'cursor-pointer peer data-[state=checked]:bg-surface-inverse data-[state=unchecked]:bg-surface-tertiary disabled:data-[state=unchecked]:bg-surface-tertiary-disabled disabled:data-[state=checked]:bg-surface-tertiary-disabled group/switch inline-flex shrink-0 items-center rounded-full transition-all outline-none disabled:cursor-not-allowed',
  {
    variants: {
      size: {
        sm: 'h-4 w-8 p-px',
        md: 'h-5 w-10 p-0.5',
        lg: 'h-6 w-12 p-0.5',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

const className =
  'bg-surface-variant border-primary group-disabled/switch:bg-surface-disabled pointer-events-none block rounded-full border data-[state=unchecked]:translate-x-0 transition-[transform,color,var(--default-transition-duration)]';

export const switchThumbVariants = cva(className, {
  variants: {
    size: {
      sm: 'data-[state=checked]:translate-x-[calc(100%+2px)] h-3.5 w-3.5 group-active/switch:data-[animate=true]:w-[18px] group-active/switch:data-[state=checked]:translate-x-[calc(100%-6px)]',
      md: 'data-[state=checked]:translate-x-[calc(100%+4px)] h-4 w-4 group-active/switch:data-[animate=true]:w-6 group-active/switch:data-[state=checked]:translate-x-[calc(100%-12px)]',
      lg: 'data-[state=checked]:translate-x-[calc(100%+4px)] h-5 w-5 group-active/switch:data-[animate=true]:w-[30px] group-active/switch:data-[state=checked]:translate-x-[calc(100%-16px)]',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export type SwitchVariants = VariantProps<typeof switchVariants>;
export type SwitchThumbVariants = VariantProps<typeof switchThumbVariants>;
