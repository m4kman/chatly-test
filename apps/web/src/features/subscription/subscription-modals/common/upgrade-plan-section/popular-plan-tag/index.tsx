'use client';

import { AiStarFilled } from '@repo/icons/ai-star-filled';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { useIsTablet } from '@/hooks/media-query';

export const PopularPlanTag = () => {
  const growthTag = useRemoteConfigStoreContext(
    (state) => state.subscriptionModalGrowthTag
  );
  const isTablet = useIsTablet();

  return (
    <div className="flex w-full gap-0.5 rounded-md bg-[#BCFF1F] px-2 py-1 shadow-[0_0_4px_0_#D2FF1F]">
      <AiStarFilled className="text-black" />
      <span className="text-label-sm font-medium text-black">
        <div
          // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- HTML content from trusted remote config
          dangerouslySetInnerHTML={{
            __html: isTablet ? growthTag.labelTablet : growthTag.label,
          }}
        />
      </span>
    </div>
  );
};
