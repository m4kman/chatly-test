import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

interface UseGrowthCampaignMainContentParams {
  selectedIndex: number;
}
export const useGrowthCampaignMainContent = ({
  selectedIndex,
}: UseGrowthCampaignMainContentParams) => {
  const growthCampainModalSteps = useRemoteConfigStoreContext(
    (state) => state.growthCampaignModalSteps
  );
  const stepIndicators = growthCampainModalSteps
    ? growthCampainModalSteps.map((_, index) => index)
    : [];

  const asset = growthCampainModalSteps[selectedIndex]?.asset;
  return {
    growthCampainModalSteps,
    stepIndicators,
    poster: asset.poster,
    video: asset.video,
  };
};
