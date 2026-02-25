import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

export const menuItemRootVariants = cva(
  'group flex w-full items-center gap-3 bg-fill transition-all duration-500 aria-disabled:pointer-events-none aria-disabled:bg-fill-disabled hover:bg-fill-hover active:bg-fill-active',
  {
    variants: {
      size: {
        sm: 'h-7 py-1.5 px-2 rounded-[10px] gap-1',
        md: 'h-8 px-2.5 py-1.5 rounded-xl gap-1.5',
        lg: 'h-10 py-2.5 px-3 rounded-2xl gap-2',
        xl: 'h-12 py-2.5 px-3.5 rounded-[18px] gap-2',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export const menuItemTitleVariants = cva(
  'text-ellipsis text-primary group-aria-disabled:text-disabled',
  {
    variants: {
      size: {
        sm: 'text-label-md',
        md: 'text-label-md',
        lg: 'text-label-lg',
        xl: 'text-label-xl',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export const menuItemIconVariants = cva(
  'flex items-center text-tertiary group-aria-disabled:text-disabled',
  {
    variants: {
      size: {
        sm: 'size-3.5',
        md: 'size-4',
        lg: 'size-5',
        xl: 'size-6',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export type MenuItemRootVariantsProps = VariantProps<
  typeof menuItemRootVariants
>;

export type MenuItemTitleVariantsProps = VariantProps<
  typeof menuItemTitleVariants
>;

export type MenuItemIconVariantsProps = VariantProps<
  typeof menuItemIconVariants
>;
