import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

const cardBase = 'flex h-full flex-col items-center justify-start';
const cardImageContainerBase = 'relative w-full shrink-0 overflow-hidden';
const cardImageBase = 'object-cover';
const cardContentBase = 'flex w-full flex-1 items-start justify-between';
const supportCardContentBase = 'text-secondary';

export const cardVariants = cva(cardBase, {
  variants: {
    variant: {
      default:
        'w-[343px] gap-2 rounded-2xl border-primary bg-surface transition-shadow duration-300 hover:shadow-[0_10px_20px_0_rgba(0,0,0,0.08)] tablet:w-[328px] laptop:w-[265px] desktop:w-[373px]',
      aiImageGenerator: 'w-[224px] gap-4',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const cardImageContainerVariants = cva(cardImageContainerBase, {
  variants: {
    variant: {
      default: 'h-[376px]',
      aiImageGenerator: 'h-[224px]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const cardImageVariants = cva(cardImageBase, {
  variants: {
    variant: {
      default: 'rounded-xl',
      aiImageGenerator: 'rounded-xl',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const cardContentVariants = cva(cardContentBase, {
  variants: {
    variant: {
      default: 'gap-2 p-4 pb-6 laptop:gap-3 flex-col',
      aiImageGenerator: 'gap-2 pr-4 flex-col-reverse',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const supportCardContentVariants = cva(supportCardContentBase, {
  variants: {
    variant: {
      default: 'text-body-sm',
      aiImageGenerator: 'text-label-sm',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export type BlogCardVariantProps = VariantProps<typeof cardVariants>;
