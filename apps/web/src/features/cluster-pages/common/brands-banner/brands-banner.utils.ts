import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

const LOGOS_CONTAINER_BASE = 'relative w-full';
const LOGOS_CONTAINER_LEFT_GRADIENT_BASE =
  'absolute -left-2.5 z-10 bg-linear-to-r from-30% to-transparent';
const LOGOS_CONTAINER_RIGHT_GRADIENT_BASE =
  'absolute -right-2.5 z-10 bg-linear-to-l from-30% to-transparent';
const MARQUEE_CONTAINER_BASE = 'shrink-0';
const IMAGE_CONTAINER_BASE = 'relative';
const IMAGE_BASE = 'object-contain';

export const mainContainerVariants = cva('', {
  variants: {
    variant: {
      default:
        'flex flex-col items-center justify-center gap-4 bg-fill-secondary px-4 py-8 tablet:px-10 laptop:flex-row laptop:gap-5 laptop:px-20 laptop:py-12 desktop:px-32 desktop:py-12',
      igModelsPage: '',
      imageGeneratorPage: '',
    },
  },
});

export const titleVariants = cva('', {
  variants: {
    variant: {
      default:
        'w-full text-center text-body-md text-secondary laptop:w-[228px] laptop:text-left laptop:text-heading-xs',
      igModelsPage: '',
      imageGeneratorPage: '',
    },
  },
});

export const logosContainerVariants = cva(LOGOS_CONTAINER_BASE, {
  variants: {
    variant: {
      default: 'laptop:w-[616px] desktop:w-[936px]',
      igModelsPage: 'mx-auto max-w-[1406px] overflow-hidden py-7',
      imageGeneratorPage: 'mx-auto max-w-[1406px] overflow-hidden py-7',
    },
  },
});

export const logosContainerLeftGradientVariants = cva(
  LOGOS_CONTAINER_LEFT_GRADIENT_BASE,
  {
    variants: {
      variant: {
        default: 'top-0 h-[42px] laptop:h-[72px] w-[65px] from-[#f0f0f0]',
        igModelsPage: '',
        imageGeneratorPage:
          'top-1/2 h-[44px] -translate-y-1/2 w-[85px] from-white',
      },
    },
  }
);

export const logosContainerRightGradientVariants = cva(
  LOGOS_CONTAINER_RIGHT_GRADIENT_BASE,
  {
    variants: {
      variant: {
        default: 'top-0 h-[42px] laptop:h-[72px] w-[65px] from-[#f0f0f0]',
        igModelsPage: '',
        imageGeneratorPage:
          'top-1/2 h-[44px] -translate-y-1/2 w-[85px] from-white',
      },
    },
  }
);

export const marqueeContainerVariants = cva(MARQUEE_CONTAINER_BASE, {
  variants: {
    variant: {
      default: '',
      igModelsPage: 'h-[44px]',
      imageGeneratorPage: 'h-[44px] shrink-0',
    },
  },
});

export const imageContainerVariants = cva(IMAGE_CONTAINER_BASE, {
  variants: {
    variant: {
      default:
        'ml-6 h-[42px] w-16 laptop:ml-12 laptop:h-[72px] laptop:w-[108px]',
      igModelsPage: '',
      imageGeneratorPage: '',
    },
  },
});

export const imageVariants = cva(IMAGE_BASE, {
  variants: {
    variant: {
      default: 'size-full',
      igModelsPage: 'ml-7 h-auto max-h-7 w-auto',
      imageGeneratorPage: 'ml-7 h-auto max-h-7 w-auto',
    },
  },
});

export type BrandsBannerVariantProps = VariantProps<
  typeof mainContainerVariants
>;
