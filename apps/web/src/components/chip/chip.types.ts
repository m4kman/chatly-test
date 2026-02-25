import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps, ReactNode } from 'react';

import type { chipVariants, ChipVariantsProp } from './chip.utils';

export type ChipWithVariantProps = Omit<ComponentProps<'button'>, 'size'> &
  ChipVariantsProp;

export type ChipRootProps = ComponentProps<'div'>;

export type ChipSlotProps = ComponentProps<'button'>;

export type ChipProps = ChipWithVariantProps & ChipWithSlotProps;

export interface ChipWithSlotProps {
  startSlot?: ReactNode | null;
  startSlotProps?: ChipSlotProps;
  endSlot?: ReactNode | null;
  endSlotProps?: ChipSlotProps;
  containerProps?: ChipRootProps;
}

export type ChipBaseVariantsProp = VariantProps<typeof chipVariants>;
