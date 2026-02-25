import type { PropsWithSearchParams } from '@repo/types/common';
import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { getSearchParam } from '@repo/utils/search-params';
import { redirect } from 'next/navigation';

import { SubscriptionSuccess } from '@/features/subscription-success';

const SubscriptionSuccessPage: FC<PropsWithSearchParams> = async (props) => {
  const { searchParams: searchParamsPromise } = props;
  const searchParams = await searchParamsPromise;
  const checkoutSessionId = getSearchParam(
    searchParams,
    SEARCH_PARAM_KEYS.SESSION_ID,
    null
  );

  if (!checkoutSessionId) {
    redirect(ABSOLUTE_ROUTES.ROOT);
  }

  return <SubscriptionSuccess checkoutSessionId={checkoutSessionId} />;
};

export default SubscriptionSuccessPage;
