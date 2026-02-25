import type { PropsWithSearchParams } from '@repo/types/common';
import type { FC } from 'react';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { getSearchParam } from '@repo/utils/search-params';
import { notFound } from 'next/navigation';

import { StripeRedirect } from '@/features/stripe-redirect';

const Page: FC<PropsWithSearchParams> = async (props) => {
  const { searchParams: searchParamsPromise } = props;
  const searchParams = await searchParamsPromise;
  if (
    !searchParams[SEARCH_PARAM_KEYS.PRICE_ID] ||
    !searchParams[SEARCH_PARAM_KEYS.QUANTITY]
  ) {
    notFound();
  }

  const priceId = getSearchParam(searchParams, SEARCH_PARAM_KEYS.PRICE_ID, '');
  const coupon = getSearchParam(searchParams, SEARCH_PARAM_KEYS.COUPON, '');

  return <StripeRedirect priceId={priceId} coupon={coupon} />;
};

export default Page;
