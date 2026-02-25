import type { FC } from 'react';
import { CheckIcon } from '@repo/icons/check';

import { SUBSCRIPTION_MODAL_OFFERINGS } from '../subscription-items.constants';

export const SubscriptionModalOfferings: FC = () => {
  return (
    <div className="flex w-full flex-col gap-3">
      {SUBSCRIPTION_MODAL_OFFERINGS.map((offering) => (
        <div key={offering} className="flex items-center gap-3">
          <CheckIcon className="size-[18px] shrink-0 text-success" />
          <p className="text-body-sm">{offering}</p>
        </div>
      ))}
    </div>
  );
};
