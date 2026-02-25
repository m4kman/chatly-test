import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

const MAIN_CONTAINER_BASE = 'flex flex-col items-center justify-center px-4';
const HEADER_CONTAINER_BASE = 'flex flex-col items-center';
const TITLE_BASE = 'text-center font-semibold text-primary';
const SUBTITLE_BASE = 'text-secondary!';
const ACCORDION_BASE = 'w-full';
const ACCORDION_ITEM_BASE = 'my-0 rounded-none border-b bg-transparent';
const ACCORDION_TRIGGER_BASE =
  "group justify-between p-0 text-left data-[state='open']:pb-4";
const ACCORDION_CONTENT_BASE = 'font-normal text-secondary!';

const sharedVariant = <T extends string>(classes: T) => ({
  aiImageGenerator: classes,
  igModels: classes,
});

export const mainContainerVariants = cva(MAIN_CONTAINER_BASE, {
  variants: {
    variant: {
      default:
        'gap-8 py-20 tablet:gap-16 tablet:px-10 laptop:p-20 desktop:p-32 max-w-[1408px] mx-auto',
      aiTools:
        'mx-auto max-w-[1408px] gap-8 py-20 tablet:gap-16 tablet:px-10 laptop:p-20 desktop:p-32',
      ...sharedVariant(
        'gap-7 py-8 tablet:gap-16 tablet:px-16 tablet:py-20 tablet:gap-16 desktop-sm:px-32'
      ),
      aiDocumentGenerator:
        'gap-8 py-8 tablet:px-8 tablet:py-12 desktop-sm:p-24 xl:px-32 tablet:gap-12 desktop-sm:gap-20 desktop-sm:py-16',
      miniApp: 'max-w-[1168px] mx-auto px-0 py-10 gap-8 tablet:gap-16 w-full',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const headerContainerVariants = cva(HEADER_CONTAINER_BASE, {
  variants: {
    variant: {
      default: 'gap-2 tablet:gap-3',
      aiTools: 'gap-2 tablet:gap-3 text-center',
      ...sharedVariant(
        'gap-3 desktop-sm:gap-4 text-center max-w-[1184px] mx-auto'
      ),
      aiDocumentGenerator: 'gap-5 text-center max-w-[1664px] mx-auto',
      miniApp: 'gap-5 text-center',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const titleVariants = cva(TITLE_BASE, {
  variants: {
    variant: {
      default: 'text-heading-lg tablet:text-heading-2xl laptop:text-heading-xl',
      aiTools:
        'text-heading-sm tablet:text-heading-xl desktop-sm:text-display-xs',
      ...sharedVariant(
        'text-heading-sm tablet:text-heading-lg desktop-sm:text-display-xs'
      ),
      aiDocumentGenerator:
        'text-heading-sm tablet:text-heading-xl desktop-sm:text-display-xs',
      miniApp:
        'text-heading-sm tablet:text-heading-lg desktop-sm:text-heading-xl',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const subtitleVariants = cva(SUBTITLE_BASE, {
  variants: {
    variant: {
      default:
        'text-center text-body-xs tablet:text-body-sm laptop:text-body-lg',
      aiImageGenerator: 'text-label-sm tablet:text-heading-xs',
      igModels: 'text-body-md tablet:text-heading-xs',
      aiTools: 'text-body-xs tablet:text-body-sm laptop:text-body-lg',
      aiDocumentGenerator:
        'text-body-xs tablet:text-body-sm desktop-sm:text-heading-xs',
      miniApp: 'text-body-xs tablet:text-body-sm desktop-sm:text-heading-xs',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const accordionVariants = cva(ACCORDION_BASE, {
  variants: {
    variant: {
      default: 'tablet:w-[688px] laptop:w-[864px] desktop:w-[1024px]',
      aiTools: 'tablet:w-[688px] laptop:w-[864px] desktop:w-[1024px]',
      ...sharedVariant('tablet:w-[688px] laptop:w-[864px] desktop:w-[1024px]'),
      aiDocumentGenerator: 'max-w-[1664px] mx-auto',
      miniApp: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const accordionItemVariants = cva(ACCORDION_ITEM_BASE, {
  variants: {
    variant: {
      default: 'py-5 laptop:px-4',
      aiTools: 'py-5 laptop:px-4',
      ...sharedVariant('py-5 laptop:px-4'),
      aiDocumentGenerator: 'p-4',
      miniApp: 'p-4 border-b-secondary',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const accordionTriggerVariants = cva(ACCORDION_TRIGGER_BASE, {
  variants: {
    variant: {
      default:
        'text-body-md font-medium tablet:text-body-lg laptop:text-heading-xs gap-3 laptop:gap-4',
      aiTools:
        'text-body-md font-medium tablet:text-body-lg laptop:text-heading-xs gap-3 laptop:gap-4',
      ...sharedVariant(
        'text-body-md font-medium tablet:text-body-lg laptop:text-heading-xs gap-3 laptop:gap-4'
      ),
      aiDocumentGenerator: 'text-body-lg gap-4',
      miniApp: 'text-body-lg gap-4',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const accordionContentVariants = cva(ACCORDION_CONTENT_BASE, {
  variants: {
    variant: {
      default: 'text-body-sm tablet:text-body-md laptop:text-body-lg',
      aiTools: 'text-body-sm tablet:text-body-md laptop:text-body-lg',
      ...sharedVariant('text-body-sm tablet:text-body-md laptop:text-body-lg'),
      aiDocumentGenerator: 'text-body-lg',
      miniApp: 'text-body-lg',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export type FaqSectionVariantProps = VariantProps<typeof mainContainerVariants>;
