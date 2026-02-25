import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

export const toastBarVariants = cva(
  'pointer-events-auto flex bg-surface gap-2 bg-surface-variant rounded-2xl items-center text-primary will-change-transform shadow-md border border-primary pl-3 p-2 w-[360px]',
  {
    variants: {
      type: {
        error: '',
        success: '',
        warning: '',
        info: '',
        none: '',
      },
      size: {
        'with-cta': '',
        'without-cta': '',
        none: '',
      },
    },
    defaultVariants: {
      type: 'success',
      size: 'without-cta',
    },
  }
);

export type ToastBarVariantProps = VariantProps<typeof toastBarVariants>;
