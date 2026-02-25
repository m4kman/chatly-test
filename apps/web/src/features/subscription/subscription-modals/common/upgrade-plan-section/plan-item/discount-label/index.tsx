import type { FC } from 'react';
import { Badge } from '@repo/ui/badge';

interface ProDiscountLabelProps {
  discountValue: number;
}

export const DiscountLabel: FC<ProDiscountLabelProps> = ({ discountValue }) => {
  if (!discountValue) {
    return null;
  }

  return (
    <Badge variant="brand-on-surface" className="text-nowrap">
      Save {discountValue}%
    </Badge>
  );
};
