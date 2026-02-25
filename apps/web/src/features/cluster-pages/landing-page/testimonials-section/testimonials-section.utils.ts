import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

const mainContainerBase = 'flex flex-col items-center justify-center px-4';
const headerContainerBase = 'flex flex-col items-center';
const titleBase = 'font-semibold text-primary';
const subtitleBase = 'text-secondary';

const sharedVariant = <T extends string>(classes: T) => ({
  aiImageGenerator: classes,
  igModels: classes,
});

export const mainContainerVariants = cva(mainContainerBase, {
  variants: {
    variant: {
      default:
        'gap-8 py-20 tablet:gap-16 tablet:px-10 laptop:p-20 desktop:p-32',
      aiTools:
        'gap-8 py-20 tablet:gap-16 tablet:px-10 laptop:p-20 desktop:p-32',
      ...sharedVariant(
        'gap-7 py-8 tablet:gap-8 tablet:px-12 tablet:py-20 desktop-sm:gap-9'
      ),
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const headerContainerVariants = cva(headerContainerBase, {
  variants: {
    variant: {
      default: 'gap-2 tablet:gap-3',
      aiTools: 'gap-2 text-center tablet:gap-3 mx-auto max-w-[1408px]',
      ...sharedVariant('gap-3 text-center tablet:gap-4 mx-auto max-w-[1192px]'),
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const titleVariants = cva(titleBase, {
  variants: {
    variant: {
      default:
        'text-center text-heading-lg tablet:text-heading-2xl laptop:text-heading-xl',
      aiTools:
        'text-heading-sm tablet:text-heading-xl desktop-sm:text-display-xs',
      ...sharedVariant(
        'text-heading-sm tablet:text-heading-lg desktop-sm:text-display-xs'
      ),
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const subtitleVariants = cva(subtitleBase, {
  variants: {
    variant: {
      default:
        'text-center text-body-xs tablet:text-body-md laptop:text-heading-xs',
      aiImageGenerator:
        'text-label-sm tablet:text-body-md desktop-sm:text-heading-xs',
      igModels: 'text-body-md tablet:text-heading-xs',
      aiTools: 'text-body-xs tablet:text-body-md laptop:text-heading-xs',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export type TestimonialsSectionVariantProps = VariantProps<
  typeof mainContainerVariants
>;
