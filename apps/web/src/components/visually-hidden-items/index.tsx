import type { FC } from 'react';
import type { VisuallyHiddenItemsProps } from './visually-hidden-items.types';
import { DialogDescription, DialogTitle } from '@repo/ui/dialog';
import { SheetDescription } from '@repo/ui/sheet';

import { VisuallyHidden } from '@repo/ui/visually-hidden';
import { VisuallyHiddenItemVariant } from './visually-hidden-items.types';

export const VisuallyHiddenItems: FC<VisuallyHiddenItemsProps> = ({
  title,
  description,
  variant,
}) => {
  switch (variant) {
    case VisuallyHiddenItemVariant.Dialog:
      return (
        <VisuallyHidden>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </VisuallyHidden>
      );
    case VisuallyHiddenItemVariant.Sheet:
      return (
        <VisuallyHidden>
          <SheetDescription>{description}</SheetDescription>
        </VisuallyHidden>
      );
    default:
      return null;
  }
};
