import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps, ReactNode, RefObject } from 'react';

import type { inputBaseVariants } from '@/components/input/input.utils';

export type InputWithVariantProps = Omit<ComponentProps<'input'>, 'size'> &
  InputBaseVariantsProp;

export type InputRootProps = ComponentProps<'div'>;

export type InputSlotProps = ComponentProps<'div'>;

export type InputProps = InputWithVariantProps & InputWithSlotProps;

export type InputContainerProps = InputRootProps & {
  containerRef?: RefObject<HTMLDivElement>;
};

export interface InputWithSlotProps {
  startSlot?: ReactNode | null;
  startSlotProps?: InputSlotProps;
  endSlot?: ReactNode | null;
  endSlotProps?: InputSlotProps;
  containerProps?: InputContainerProps;
}

export type InputBaseVariantsProp = VariantProps<typeof inputBaseVariants>;
