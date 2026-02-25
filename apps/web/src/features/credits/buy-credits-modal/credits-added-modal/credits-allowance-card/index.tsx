import type { TopupsDetailsFeatureItem } from '@repo/types/remote-config';
import type { FC } from 'react';

import { CheckIcon } from '@repo/icons/check';

interface CreditsAllowanceCardProps {
  creditsAdded: string;
  items?: TopupsDetailsFeatureItem[];
}

export const CreditsAllowanceCard: FC<CreditsAllowanceCardProps> = ({
  creditsAdded,
  items,
}) => {
  return (
    <div className="flex w-full flex-col gap-4 overflow-clip rounded-2xl border border-primary px-4 pt-4 pb-6">
      <p className="text-body-xs font-medium text-primary">
        {creditsAdded} credits can allow:
      </p>

      <div className="flex flex-col gap-4">
        {items?.map((item) => (
          <div key={item.label} className="flex items-center gap-2 px-2">
            <CheckIcon className="size-6 shrink-0 text-primary" />
            <span className="flex-1 text-body-xs text-primary">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
