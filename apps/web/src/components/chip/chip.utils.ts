import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

export const chipVariants = cva(
  'flex items-center text-center cursor-pointer text-ellipsis whitespace-nowrap justify-center transition-all duration-500 border border-secondary bg-fill text-primary hover:bg-fill-hover hover:border-secondary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-secondary disabled:border-secondary-disabled disabled:bg-fill-disabled disabled:text-disabled disabled:cursor-not-allowed data-[error=true]:border-critical data-[error=true]:text-critical data-[error=true]:hover:bg-surface-critical data-[error=true]:hover:border-critical data-[error=true]:focus-visible:ring-critical',
  {
    variants: {
      size: {
        sm: 'sm h-6 px-2 py-1 gap-1 text-label-xs [&>svg]:size-3 rounded-lg min-w-10 [&:has(.chip-icon-start)]:min-w-14 [&:has(.chip-icon-end)]:min-w-14 [&:has(.chip-cross)]:pr-1 [&:has(.chip-icon-start)]:pl-1 [&:has(.chip-icon-end)]:pr-1 [&:has(.chip-icon-start):has(.chip-icon-end)]:pl-1 [&:has(.chip-icon-start):has(.chip-icon-end)]:pr-1 [&:has(.chip-icon-start):has(.chip-cross)]:pl-1 [&:has(.chip-icon-start):has(.chip-cross)]:pr-1',
        md: 'md h-7 px-2 py-1 gap-1 text-label-sm [&>svg]:size-3.5 rounded-[10px] min-w-[46px] [&:has(.chip-icon-start)]:min-w-[62px] [&:has(.chip-icon-end)]:min-w-[62px] [&:has(.chip-cross)]:pr-1 [&:has(.chip-icon-start)]:pl-1 [&:has(.chip-icon-end)]:pr-1 [&:has(.chip-icon-start):has(.chip-icon-end)]:pl-1 [&:has(.chip-icon-start):has(.chip-icon-end)]:pr-1 [&:has(.chip-icon-start):has(.chip-cross)]:pl-1 [&:has(.chip-icon-start):has(.chip-cross)]:pr-1',
        lg: 'lg h-8 px-2.5 py-[5px] gap-1.5 text-label-md [&>svg]:size-4 rounded-xl min-w-[55px] [&:has(.chip-icon-start)]:min-w-[71px] [&:has(.chip-icon-end)]:min-w-[71px] [&:has(.chip-cross)]:pr-[5px] [&:has(.chip-icon-start)]:pl-1 [&:has(.chip-icon-end)]:pr-[5px] [&:has(.chip-icon-start):has(.chip-icon-end)]:pl-1 [&:has(.chip-icon-start):has(.chip-icon-end)]:pr-1 [&:has(.chip-icon-start):has(.chip-cross)]:pl-1 [&:has(.chip-icon-start):has(.chip-cross)]:pr-1',
        xl: 'xl h-10 px-3 py-1.5 gap-2 text-label-lg [&>svg]:size-[18px] rounded-2xl min-w-[59px] [&:has(.chip-icon-start)]:min-w-[77px] [&:has(.chip-icon-end)]:min-w-[77px] [&:has(.chip-cross)]:pr-1.5 [&:has(.chip-icon-start)]:pl-3 [&:has(.chip-icon-end)]:pr-1.5 [&:has(.chip-icon-start):has(.chip-icon-end)]:pl-3 [&:has(.chip-icon-start):has(.chip-icon-end)]:pr-1.5 [&:has(.chip-icon-start):has(.chip-cross)]:pl-3 [&:has(.chip-icon-start):has(.chip-cross)]:pr-3',
        none: '',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export type ChipVariantsProp = VariantProps<typeof chipVariants>;

export const chipIconClasses =
  'flex items-center justify-center [.xs_&]:size-3 [.sm_&]:size-3.5 [.md_&]:size-4 [.lg_&]:size-[18px]';

export const chipCrossVariants = cva(
  'flex items-center justify-center shrink-0 transition-all duration-500 hover:bg-fill-tertiary data-[error=true]:text-critical data-[error=true]:hover:bg-fill-secondary',
  {
    variants: {
      size: {
        sm: 'p-0.5 rounded-sm [&>svg]:size-3',
        md: 'p-[3px] rounded-md [&>svg]:size-3.5',
        lg: 'p-[3px] rounded-lg [&>svg]:size-4',
        xl: 'p-[5px] rounded-[10px] [&>svg]:size-[18px]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export type ChipCrossVariantsProp = VariantProps<typeof chipCrossVariants>;
