import { DialogName } from '@repo/constants/dialogs';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import { useShallow } from 'zustand/react/shallow';

import { useUserStoreContext } from '@/stores/user-store';
import { GROWTH_CAMPAIGN_MODAL_UTM_EXPERIMENT } from './growth-campaign-modal.constants';

export const useGrowthCampaignModal = () => {
  const user = useUserStoreContext((state) => state.user);
  const searchParams = useSearchParams();
  const router = useRouter();
  const utmExperimentParam =
    searchParams.get(SEARCH_PARAM_KEYS.UTM_EXPERIMENT) ?? '';
  const [currentStep, setCurrentStep] = useState(0);
  const { isOpen, setIsOpen, closeAllDialogs } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.GROWTH_CAMPAIGN_MODAL),
      setIsOpen: state.setDialogOpen,
      closeAllDialogs: state.closeAll,
    }))
  );

  useEffect(() => {
    if (
      utmExperimentParam?.toLowerCase() === GROWTH_CAMPAIGN_MODAL_UTM_EXPERIMENT
    ) {
      if (!user) {
        closeAllDialogs();
        setIsOpen(DialogName.GROWTH_CAMPAIGN_MODAL, true);
        localStorage.setItem(
          LOCAL_STORAGE_KEYS.HAS_SEEN_ONBOARDING_MODAL,
          'true'
        );
      } else {
        const newSearchParams = new URLSearchParams(searchParams.toString());
        newSearchParams.delete(SEARCH_PARAM_KEYS.UTM_EXPERIMENT);

        router.replace(`?${newSearchParams.toString()}`, { scroll: false });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [utmExperimentParam]);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(DialogName.GROWTH_CAMPAIGN_MODAL, open);
  };

  return {
    isOpen,
    handleOpenChange,
    setIsModalOpen: (open: boolean) =>
      setIsOpen(DialogName.GROWTH_CAMPAIGN_MODAL, open),
    currentStep,
    handleStepChange: setCurrentStep,
    showAuthAndReviews: currentStep === 3,
  };
};
