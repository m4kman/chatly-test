import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useMemo } from 'react';

export const useGrowthReviewsShowcase = () => {
  const growthCampaignModalReviews = useRemoteConfigStoreContext(
    (state) => state.growthCampaignModalReviews
  );
  const reviewChunks = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) =>
        growthCampaignModalReviews.slice(i * 3, i * 3 + 3)
      ).filter((chunk) => chunk.length),
    [growthCampaignModalReviews]
  );
  return { reviewChunks };
};
