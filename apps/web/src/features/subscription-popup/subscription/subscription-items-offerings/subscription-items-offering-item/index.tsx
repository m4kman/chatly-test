import type { SubscriptionOffering } from '@repo/types/remote-config';
import type { FC } from 'react';
import { CheckIcon } from '@repo/icons/check';
import { XIcon } from '@repo/icons/x';

interface OfferingItemProps {
  offering: SubscriptionOffering;
}
export const SubscriptionOfferingItem: FC<OfferingItemProps> = ({
  offering,
}) => {
  return (
    <div className="flex size-full max-h-[72px] items-start gap-4 overflow-clip">
      {offering.isAvailable ? (
        <CheckIcon className="size-6 shrink-0 stroke-[2.5] text-success" />
      ) : (
        <XIcon className="size-6 shrink-0 stroke-[2.5] text-critical" />
      )}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-x-2">
          <p className="text-body-lg font-bold text-primary">
            {offering.heading}
          </p>
          {offering.comingSoon && (
            <div className="flex items-center justify-center rounded-[35px] bg-fill-secondary px-2 py-0.5 text-label-sm whitespace-nowrap text-primary">
              Coming soon
            </div>
          )}
        </div>
        <p className="text-body-sm text-secondary">{offering.description}</p>
      </div>
    </div>
  );
};
