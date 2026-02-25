import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

const sharedVariant = <T extends string>(classes: T) => ({
  aiImageGenerator: classes,
  igModels: classes,
});

export const mainContainerVariants = cva('', {
  variants: {
    variant: {
      ...sharedVariant(
        'flex flex-col items-center justify-center gap-8 px-4 py-8 tablet:gap-16 tablet:px-8 tablet:py-20 desktop-sm:p-20 desktop:p-32'
      ),
    },
  },
});

export const headerContainerVariants = cva('', {
  variants: {
    variant: {
      ...sharedVariant(
        'flex flex-col items-center text-center justify-center gap-4 max-w-[1120px] mx-auto'
      ),
    },
  },
});

export const titleVariants = cva('', {
  variants: {
    variant: {
      ...sharedVariant(
        'text-heading-sm font-semibold text-primary tablet:text-heading-lg desktop-sm:text-display-xs'
      ),
    },
  },
});

export const subtitleVariants = cva('', {
  variants: {
    variant: {
      aiImageGenerator:
        'text-secondary text-body-md desktop-sm:text-heading-xs',
      igModels: 'text-secondary text-body-md tablet:text-heading-xs',
    },
  },
});

export const itemsContainerVariants = cva('', {
  variants: {
    variant: {
      ...sharedVariant(
        'flex flex-col items-center justify-center gap-16 tablet:gap-32 max-w-[1068px]'
      ),
    },
  },
});

export const itemVariants = cva('', {
  variants: {
    variant: {
      ...sharedVariant(
        'flex flex-col-reverse desktop-sm:flex-row gap-10 justify-between w-full max-w-[486px] desktop-sm:max-w-none items-center'
      ),
    },
  },
});

export const itemContentVariants = cva('', {
  variants: {
    variant: {
      ...sharedVariant('flex flex-col gap-8 desktop-sm:w-1/2'),
    },
  },
});

export const zFoldVariants = cva('', {
  variants: {
    variant: {
      ...sharedVariant('desktop-sm:flex-row-reverse'),
    },
  },
});

export const itemContentHeaderVariants = cva('', {
  variants: {
    variant: {
      ...sharedVariant('flex flex-col gap-3 tablet:gap-5'),
    },
  },
});

export const itemTitleVariants = cva('', {
  variants: {
    variant: {
      ...sharedVariant(
        'text-heading-xs font-semibold text-primary tablet:text-heading-sm desktop-sm:text-heading-lg'
      ),
    },
  },
});

export const itemDescriptionVariants = cva('', {
  variants: {
    variant: {
      ...sharedVariant(
        'text-secondary text-body-xs tablet:text-body-md desktop-sm:text-body-lg'
      ),
    },
  },
});

export const itemMediaVariants = cva('', {
  variants: {
    variant: {
      ...sharedVariant(
        'relative w-full aspect-486/312 max-w-[486px] desktop-sm:max-w-none max-h-[312px] desktop-sm:w-1/2'
      ),
    },
  },
});

export const ITEM_BUTTON_VARIANTS = {
  aiImageGenerator: {
    variant: 'primary',
    size: 'lg',
    shape: 'pill',
  },
} as const;

export type ZFoldSectionVariantProps = VariantProps<
  typeof mainContainerVariants
>;
