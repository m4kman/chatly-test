import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import type { ButtonProps } from '../button/button.interface';
import type { Separator } from '../separator';

export interface SplitButtonProps {
  startSlot?: ReactNode;
  endSlot?: ReactNode;
  mainButtonProps?: ButtonProps;
  secondaryButtonProps?: ButtonProps;
  className?: string;
  defaultMainButton?: ReactNode;
  defaultSecondaryButton?: ReactNode;
  separatorProps?: ComponentPropsWithoutRef<typeof Separator>;
}
