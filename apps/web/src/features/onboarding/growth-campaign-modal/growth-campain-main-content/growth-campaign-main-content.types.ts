import type { Dispatch, SetStateAction } from 'react';

export interface GrowthCampaignMainContentProps {
  selectedIndex: number;
  handleStepChange: Dispatch<SetStateAction<number>>;
}
