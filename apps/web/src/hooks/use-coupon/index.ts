import type { DiscountPercentages } from '@repo/types/remote-config';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { typedObjectEntries } from '@repo/utils/object';
import Cookies from 'js-cookie';

import { useShallow } from 'zustand/react/shallow';
import { getUtmPlan } from '@/utils/utm';
import { useUtmModel } from '../use-utm-model';

export const useCoupon = () => {
  const utmCoupon =
    typeof window !== 'undefined' ? Cookies.get(COOKIE_KEYS.UTM_COUPON) : null;

  const { isUtmModelFlow } = useUtmModel();

  const { isUtmPlanBasic } = getUtmPlan();

  const { discountPercentages, utmCoupons } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      discountPercentages: state.discountPercentages,
      utmCoupons: state.utmCoupons,
    }))
  );

  const couponDetails = utmCoupon ? utmCoupons[utmCoupon] : null;

  const isCouponValid = couponDetails?.isActive;

  const shouldUseCoupon = !isUtmModelFlow && isCouponValid && !isUtmPlanBasic;

  const finalDiscountPercentages = typedObjectEntries<DiscountPercentages>(
    discountPercentages
  ).reduce((acc, [key, value]) => {
    acc[key] = shouldUseCoupon ? couponDetails.discountPercentage : value;
    return acc;
  }, {} as DiscountPercentages);

  const discountBadgeValues = typedObjectEntries<DiscountPercentages>(
    discountPercentages
  ).reduce((acc, [key, value]) => {
    acc[key] = shouldUseCoupon
      ? 100 - ((100 - value) * (100 - couponDetails.discountPercentage)) / 100
      : value;
    return acc;
  }, {} as DiscountPercentages);

  return {
    shouldUseCoupon,
    couponDetails: shouldUseCoupon ? couponDetails : null,
    discountPercentages: finalDiscountPercentages,
    discountBadgeValues: discountBadgeValues ?? finalDiscountPercentages,
  };
};
