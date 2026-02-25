import type { DiscountPercentages } from '@repo/types/remote-config';
import type { GetModalIntervalWisePricingParams } from './plan-items.types';

import { PaymentCurrency } from '@repo/constants/analytic-events/payment';

import { getDiscountedPrice } from '@/utils/subscription';

export const getProModalIntervalWisePricing = ({
  price,
  billingInterval,
}: GetModalIntervalWisePricingParams) => {
  return `${price} ${PaymentCurrency.USD.toUpperCase()}/${billingInterval.split('ly')[0]}`;
};

export const getProModalIntervalWisePricingWithDiscount = ({
  price,
  billingInterval,
  discountPercentages,
  shouldApplyDiscount = false,
}: GetModalIntervalWisePricingParams & {
  discountPercentages: DiscountPercentages;
}) => {
  const discount = discountPercentages[billingInterval];
  const discountedPrice = getProModalIntervalWisePricing({
    price: getDiscountedPrice({
      price,
      discount,
      shouldApplyDiscount,
    }),
    billingInterval,
  });

  return discountedPrice;
};
