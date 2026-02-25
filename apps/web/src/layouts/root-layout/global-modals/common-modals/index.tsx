import type { FC } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { useShallow } from 'zustand/shallow';
import { GrowthCampaignModal } from '@/features/onboarding/growth-campaign-modal';
import { OnboardingModal } from '@/features/onboarding/onboarding-modal';
import { SubscriptionPopup } from '@/features/subscription-popup';
import { useUtmModel } from '@/hooks/use-utm-model';

export const CommonModals: FC = () => {
  const { modalsToggleConfig } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      modalsToggleConfig: state.modalsToggleConfig,
    }))
  );

  const { isUtmModelFlow } = useUtmModel();

  return (
    <>
      {!isUtmModelFlow && <OnboardingModal />}
      {modalsToggleConfig.growthModals.growthCampaignModal && (
        <GrowthCampaignModal />
      )}
      <SubscriptionPopup />
    </>
  );
};
