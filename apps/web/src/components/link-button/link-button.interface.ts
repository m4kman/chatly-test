import type { VariantProps } from 'class-variance-authority';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

import type { linkButtonVariants } from './link-button.utils';

export interface LinkButtonProps
  extends
    AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof linkButtonVariants> {
  asChild?: boolean;
  startSlot?: ReactNode | null;
  endSlot?: ReactNode | null;
}

export default LinkButtonProps;
