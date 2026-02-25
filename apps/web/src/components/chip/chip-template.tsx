'use client';

import type { FC } from 'react';

import type { ChipVariantsProp } from './chip.utils';

import { CircleIcon } from '@repo/icons/circle';
import { Chip } from '.';

interface ChipTemplateProps {
  size: ChipVariantsProp['size'];
  label: string;
  startIcon: boolean;
  endIcon: boolean;
  disabled?: boolean;
  error?: boolean;
  crossable?: boolean;
}

export const ChipTemplate: FC<ChipTemplateProps> = ({
  size,
  label,
  startIcon,
  endIcon,
  error,
  crossable,
}) => {
  return (
    <Chip.Root size={size} error={error} crossable={crossable}>
      {startIcon && <CircleIcon />}
      {label}
      {endIcon && <CircleIcon />}
    </Chip.Root>
  );
};
