import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

const sharedVariant = <T extends string>(classes: T) => ({
  aiImageGenerator: classes,
  igModels: classes,
});

export const mainContainerVariants = cva('', {
  variants: {
    variant: {
      aiModels:
        'flex flex-col items-center justify-center gap-8 px-4 py-20 tablet:gap-16 tablet:px-10 laptop:p-20 desktop:p-32',
      ...sharedVariant(
        'flex flex-col items-center justify-center gap-8 px-4 py-12 tablet:px-8 desktop-sm:gap-16 desktop-sm:py-16'
      ),
      aiDocumentGenerator:
        'flex flex-col items-center justify-center gap-8 px-4 py-8 tablet:px-8 tablet:py-12 desktop-sm:p-24 xl:px-32 tablet:gap-12 desktop-sm:gap-20 desktop-sm:py-16',
    },
  },
});

export const headerContainerVariants = cva('', {
  variants: {
    variant: {
      aiModels:
        'flex w-full flex-col items-center gap-2 tablet:w-[688px] tablet:gap-3 laptop:w-[768px] desktop:w-[1184px]',
      ...sharedVariant('flex w-full flex-col items-center gap-4 text-center'),
      aiDocumentGenerator:
        'flex w-full flex-col items-center gap-5 text-center max-w-[1664px] mx-auto',
    },
  },
});

export const titleVariants = cva('', {
  variants: {
    variant: {
      aiModels:
        'text-center text-heading-lg font-semibold text-primary tablet:text-heading-2xl laptop:text-heading-xl',
      ...sharedVariant(
        'text-heading-sm font-semibold text-primary tablet:text-heading-lg desktop-sm:text-display-xs'
      ),
      aiDocumentGenerator:
        'text-heading-sm font-semibold text-primary tablet:text-heading-xl desktop-sm:text-display-xs',
    },
  },
});

export const subtitleVariants = cva('', {
  variants: {
    variant: {
      aiImageGenerator:
        'text-body-md text-secondary desktop-sm:text-heading-xs',
      igModels: 'text-body-md text-secondary tablet:text-heading-xs',
      aiModels:
        'text-center text-body-xs text-secondary tablet:text-body-sm laptop:text-body-lg',
      aiDocumentGenerator:
        'text-body-xs text-secondary tablet:text-body-sm desktop-sm:text-heading-xs',
    },
  },
});

export const itemsContainerVariants = cva('', {
  variants: {
    variant: {
      aiModels:
        'flex w-full flex-col flex-wrap items-stretch justify-start gap-6 tablet:w-[656px] tablet:flex-row tablet:gap-9 laptop:w-[864px] laptop:gap-11 desktop:w-[1184px] desktop:gap-[72px]',
      ...sharedVariant(
        'mx-auto grid max-w-[1182px] grid-cols-1 gap-6 tablet:grid-cols-2 tablet:gap-x-[72px] tablet:gap-y-8 desktop-sm:grid-cols-3'
      ),
      aiDocumentGenerator:
        'mx-auto grid max-w-[1664px] grid-cols-1 gap-8 tablet:grid-cols-2 desktop-sm:gap-x-[72px] desktop-sm:gap-y-14 desktop-sm:grid-cols-3',
    },
  },
});

export const itemVariants = cva('', {
  variants: {
    variant: {
      aiModels:
        'flex w-full flex-col items-start gap-3 tablet:w-[310px] laptop:w-64 laptop:gap-4 desktop:w-[346px]',
      ...sharedVariant(
        'flex max-w-[346px] flex-col desktop-sm:items-center items-start gap-4 desktop-sm:flex-row'
      ),
      aiDocumentGenerator: 'flex tablet:max-w-[475px] items-center gap-4 p-4',
    },
  },
});

export const itemContentVariants = cva('', {
  variants: {
    variant: {
      aiModels: 'flex flex-col items-start gap-1',
      ...sharedVariant('flex flex-col items-start gap-1'),
      aiDocumentGenerator: 'flex flex-col items-start gap-2',
    },
  },
});

export const itemTitleVariants = cva('', {
  variants: {
    variant: {
      aiModels: 'text-body-md font-semibold laptop:text-heading-xs',
      ...sharedVariant(
        'text-body-lg tablet:text-heading-xs font-semibold text-primary'
      ),
      aiDocumentGenerator:
        'text-body-md tablet:text-heading-xs font-semibold text-primary',
    },
  },
});

export const itemDescriptionVariants = cva('', {
  variants: {
    variant: {
      aiModels: 'text-body-xs text-secondary laptop:text-body-sm',
      ...sharedVariant('text-body-sm tablet:text-body-md text-secondary'),
      aiDocumentGenerator: 'text-body-xs tablet:text-body-md text-secondary',
    },
  },
});

export const itemIconContainerVariants = cva('', {
  variants: {
    variant: {
      aiModels:
        'flex items-center justify-center rounded-lg bg-[#007BFF1A] p-2',
      ...sharedVariant(
        'flex items-center justify-center rounded-lg bg-[#007BFF1A] p-2'
      ),
      aiDocumentGenerator:
        'flex items-center justify-center rounded-lg bg-fill-brand/10 p-2',
    },
  },
});

export type BenefitsSectionVariantProps = VariantProps<
  typeof mainContainerVariants
>;
