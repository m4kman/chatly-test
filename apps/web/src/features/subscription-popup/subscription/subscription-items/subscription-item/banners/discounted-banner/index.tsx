import type { FC } from 'react';

interface DiscountedBannerProps {
  discountedRate: number;
}

export const DiscountedBanner: FC<DiscountedBannerProps> = ({
  discountedRate,
}) => {
  return (
    <div className="flex h-7 items-center justify-center rounded-full border-2 border-critical bg-surface-critical p-2 text-label-md font-medium whitespace-nowrap text-critical-active">
      <span>Save {discountedRate}%</span>
    </div>
  );
};
