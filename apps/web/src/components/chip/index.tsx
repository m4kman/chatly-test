'use client';

import type { ButtonHTMLAttributes, FC, ReactNode } from 'react';
import type { ChipRootProps } from './chip.types';

import type { ChipVariantsProp } from './chip.utils';

import { XIcon } from '@repo/icons/x';
import { cn } from '@repo/ui/cn';
import { chipCrossVariants, chipIconClasses, chipVariants } from './chip.utils';

interface ChipProps extends ChipVariantsProp {
  crossable?: boolean;
  onCrossClick?: () => void;
  error?: boolean;
}

interface ChipStartIconProps {
  startIcon: ReactNode;
  className?: string;
}
const ChipStartIcon: FC<ChipStartIconProps> = ({ startIcon, className }) => {
  return (
    <div className={cn('chip-icon-start', chipIconClasses, className)}>
      {startIcon}
    </div>
  );
};

interface ChipEndIconProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  endIcon: ReactNode;
  className?: string;
}

const ChipEndIcon: FC<ChipEndIconProps> = ({ endIcon, onClick, className }) => {
  return (
    <button
      className={cn('chip-icon-end', chipIconClasses, className)}
      onClick={onClick}
      type="button"
    >
      {endIcon}
    </button>
  );
};

interface ChipCrossProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: Exclude<ChipVariantsProp['size'], 'none'>;
  error?: boolean;
  className?: string;
}

const ChipCross: FC<ChipCrossProps> = ({
  size,
  error,
  onClick,
  className,
  ...props
}) => {
  return (
    <button
      className={cn('chip-cross', chipCrossVariants({ size }), className)}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(e);
      }}
      data-error={error}
      type="button"
      aria-label="Remove"
      {...props}
    >
      <XIcon />
    </button>
  );
};

const ChipRoot = ({
  ref,
  className,
  size,
  children,
  crossable,
  onCrossClick,
  error,
  ...props
}: ChipProps & ChipRootProps) => {
  return (
    <div
      className={cn(
        chipVariants({
          size,
          className,
        })
      )}
      ref={ref}
      data-error={error}
      {...props}
    >
      {children}
      {crossable && (
        <ChipCross
          size={
            size === 'none' ? undefined : (size as Exclude<typeof size, 'none'>)
          }
          error={error}
          onClick={onCrossClick}
        />
      )}
    </div>
  );
};

ChipRoot.displayName = 'ChipRoot';
ChipStartIcon.displayName = 'ChipStartIcon';
ChipEndIcon.displayName = 'ChipEndIcon';
ChipCross.displayName = 'ChipCross';

export const Chip = {
  Root: ChipRoot,
  StartIcon: ChipStartIcon,
  EndIcon: ChipEndIcon,
  Cross: ChipCross,
};
