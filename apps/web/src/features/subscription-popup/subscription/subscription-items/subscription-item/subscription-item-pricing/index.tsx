import type { FC } from 'react';

interface SubscriptionItemPricingProps {
  price: number;
  monthlyPrice: number;
  showCutOffPrice: boolean;
}

export const SubscriptionItemPricing: FC<SubscriptionItemPricingProps> = ({
  price,
  monthlyPrice,
  showCutOffPrice,
}) => {
  return (
    <div className="flex items-center gap-1">
      {showCutOffPrice && (
        <h6 className="text-heading-md font-normal text-disabled line-through">
          ${monthlyPrice}
        </h6>
      )}
      <h3 className="text-heading-md font-semibold text-primary">
        ${price}/mo
      </h3>
    </div>
  );
};
