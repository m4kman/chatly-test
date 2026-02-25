import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

export const scrollBarVariants = cva(
  'flex touch-none select-none transition-colors',
  {
    variants: {
      orientation: {
        vertical: 'h-full border-l border-l-transparent',
        horizontal: 'flex-col border-t border-t-transparent',
      },
      size: {
        sm: '',
        md: '',
      },
    },
    compoundVariants: [
      {
        orientation: 'vertical',
        size: 'sm',
        class: 'w-2 p-0.5',
      },
      {
        orientation: 'vertical',
        size: 'md',
        class: 'w-3 p-[3px]',
      },
      {
        orientation: 'horizontal',
        size: 'sm',
        class: 'h-2 p-0.5',
      },
      {
        orientation: 'horizontal',
        size: 'md',
        class: 'h-3 p-[3px]',
      },
    ],
    defaultVariants: {
      orientation: 'vertical',
      size: 'md',
    },
  }
);

export type ScrollBarVariantsProps = VariantProps<typeof scrollBarVariants>;
