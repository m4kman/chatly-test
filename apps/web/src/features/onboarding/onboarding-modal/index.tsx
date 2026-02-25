import type { FC } from 'react';
import { Dialog, DialogContent } from '@repo/ui/dialog';

import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';

import { FeatureDescription } from './feature-description';
import { FeatureVideo } from './feature-video';
import { ModalNavigation } from './modal-navigation';
import { useOnboardingModal } from './use-onboarding-modal';

export const OnboardingModal: FC = () => {
  const {
    currentItemIndex,
    setCurrentItemIndex,
    closeOnboardingModal,
    handleFinalBtnClick,
    isOnboardingModalOpen,
    onboardingModalItems,
    loading,
  } = useOnboardingModal();

  if (loading || onboardingModalItems.length === 0) return null;

  return (
    <Dialog open={isOnboardingModalOpen}>
      <DialogContent
        onOpenAutoFocus={(e) => {
          e.preventDefault();
        }}
        className="light flex w-[343px] max-w-full items-center justify-center overflow-hidden rounded-3xl border-none py-0 tablet:w-[512px] xl:w-[683px]"
      >
        <div className="flex flex-col items-center justify-between border-none bg-primary">
          <VisuallyHiddenItems
            variant={VisuallyHiddenItemVariant.Dialog}
            title="Generic Onboarding Modal"
            description="This modal is used to showcase any new announcement or feature"
          />
          <FeatureVideo
            poster={onboardingModalItems[currentItemIndex]?.poster}
            video={onboardingModalItems[currentItemIndex]?.video}
          />
          <div className="flex flex-col gap-6 border-none p-6">
            <FeatureDescription
              currentItem={currentItemIndex + 1}
              totalItems={onboardingModalItems.length}
              description={onboardingModalItems[currentItemIndex]?.description}
              heading={onboardingModalItems[currentItemIndex]?.heading}
            />
            <ModalNavigation
              currentItemIndex={currentItemIndex}
              setCurrentItemIndex={setCurrentItemIndex}
              closeOnboardingModal={closeOnboardingModal}
              handleFinalBtnClick={handleFinalBtnClick}
              totalItems={onboardingModalItems.length}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
