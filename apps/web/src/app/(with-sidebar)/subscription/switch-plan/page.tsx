'use client';

import type { PropsWithSearchParams } from '@repo/types/common';
import type { SubscriptionPlanItemType } from '@repo/types/subscription';
import type { FC } from 'react';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { notFound } from 'next/navigation';

import { use } from 'react';
import { ChangePlanLoader } from '@/features/subscription-popup/subscription/subscription-modals/common/change-plan-loader';
import { SwitchPlanModal } from '@/features/subscription-popup/subscription/subscription-modals/switch-plan-modal';
import { useGetSubscriptionPlans } from '@/hooks/use-get-subscription-plans';

const Page: FC<PropsWithSearchParams> = (props) => {
  const { searchParams: searchParamsPromise } = props;
  const searchParams = use(searchParamsPromise);
  const { data } = useGetSubscriptionPlans();

  if (!data) {
    return <ChangePlanLoader />;
  }

  const priceId = searchParams[SEARCH_PARAM_KEYS.PRICE_ID];
  let changeToPlan: SubscriptionPlanItemType | undefined;
  Object.values(data).forEach((plan) =>
    plan.forEach((p) => {
      if (p.stripePriceId === priceId) {
        changeToPlan = p;
      }
    })
  );

  if (!changeToPlan) {
    notFound();
  }

  return <SwitchPlanModal changeToPlan={changeToPlan} />;
};

export default Page;
