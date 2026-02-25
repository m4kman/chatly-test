'use client';

import type { SubscriptionSuccessConfig } from '@repo/types/remote-config';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

const getIconContainerSize = (index: number, total: number) => {
  const distFromEdge = Math.min(index, total - 1 - index);
  if (distFromEdge === 0) return 20; // 28px
  if (distFromEdge === 1) return 28; // 40px
  return 40; // 46px for center icons
};

interface SubSuccessFooterSectionProps {
  subscriptionSuccessConfig: SubscriptionSuccessConfig;
}
export const SubSuccessFooterSection: FC<SubSuccessFooterSectionProps> = ({
  subscriptionSuccessConfig,
}) => {
  const { poweredByIcons } = subscriptionSuccessConfig;

  return (
    <div className={'flex w-full flex-col items-center justify-center gap-3'}>
      <div className="flex w-full flex-col items-center gap-2 rounded-[40px] border-[1.5px] border-primary bg-surface-variant p-3">
        {poweredByIcons.length > 0 && (
          <div className="flex items-baseline justify-around gap-1">
            {poweredByIcons.map((icon, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <div key={index} className="p-1.5">
                <Image
                  src={getCDNUrl(icon)}
                  alt="powered by"
                  width={getIconContainerSize(index, poweredByIcons.length)}
                  height={26}
                  className={cn('object-contain')}
                />
              </div>
            ))}
          </div>
        )}
        <p className="text-label-md font-medium text-secondary opacity-70">
          Powered by Top Models
        </p>
      </div>
    </div>
  );
};
