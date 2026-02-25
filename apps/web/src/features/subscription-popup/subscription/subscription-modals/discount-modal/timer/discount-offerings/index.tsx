import type { FC } from 'react';
import { CheckIcon } from '@repo/icons/check';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

interface DiscountOfferingsProps {
  discountPercentage: number;
}
export const DiscountOfferings: FC<DiscountOfferingsProps> = ({
  discountPercentage,
}) => {
  const discountModalOfferings = useRemoteConfigStoreContext(
    (state) => state.discountModalOfferings
  );

  const offerings = discountModalOfferings.find(
    (offer) => offer.discountPercentage === discountPercentage
  );

  return (
    <div className="flex w-full flex-col gap-2">
      {offerings?.features.map((offering) => (
        <div
          key={offering}
          className="flex w-full items-start gap-3 text-primary"
        >
          <CheckIcon className="mt-1 size-[18px] shrink-0" />
          <p
            className="flex-1 text-body-sm wrap-break-word"
            style={{ minWidth: 0 }}
          >
            {offering}
          </p>
        </div>
      ))}
    </div>
  );
};
