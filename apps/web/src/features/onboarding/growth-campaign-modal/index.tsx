import type { FC } from 'react';
import { Dialog, DialogCloseButton, DialogContent } from '@repo/ui/dialog';

import { GrowthCampaignAuth } from './growth-campain-auth';
import { GrowthCampaignMainContent } from './growth-campain-main-content';
import { useGrowthCampaignModal } from './use-growth-campaign-modal';

export const GrowthCampaignModal: FC = () => {
  const {
    isOpen,
    showAuthAndReviews,
    currentStep,
    handleOpenChange,
    handleStepChange,
  } = useGrowthCampaignModal();
  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        onOpenAutoFocus={(event) => event.preventDefault()}
        className="light flex h-dvh w-screen max-w-none flex-col overflow-auto rounded-none border-none p-2"
      >
        {showAuthAndReviews ? (
          <div className="relative size-full">
            <DialogCloseButton className="absolute top-3 right-3 hover:bg-transparent active:bg-transparent tablet:top-5 tablet:right-5" />
            <GrowthCampaignAuth />
          </div>
        ) : (
          <GrowthCampaignMainContent
            selectedIndex={currentStep}
            handleStepChange={handleStepChange}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};
