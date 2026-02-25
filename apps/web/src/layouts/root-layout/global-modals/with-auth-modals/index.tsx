import type { FC } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { useShallow } from 'zustand/shallow';
import { BuyCreditsModal } from '@/features/credits/buy-credits-modal';
import { CreditsAddedModal } from '@/features/credits/buy-credits-modal/credits-added-modal';
import { BasicToStandardModal } from '@/features/subscription-popup/subscription/subscription-modals/basic-to-standard-modal';
import { DailyLimitModal } from '@/features/subscription-popup/subscription/subscription-modals/daily-limit-modal';

import { DiscountModal } from '@/features/subscription-popup/subscription/subscription-modals/discount-modal';

import { ProPlanModal } from '@/features/subscription-popup/subscription/subscription-modals/pro-plan-modal';
import { InsufficientCreditsModal } from '@/features/subscription/insufficient-credits-modal';
import { CreateTeamModal } from '@/features/teams/create-team-modal';
import { InvalidInviteLinkDialog } from '@/features/teams/invalid-invite-link';
import { InviteMemberModal } from '@/features/teams/invite-member-modal';
import { JoinTeamModal } from '@/features/teams/join-team-modal';
import { CommonModals } from '../common-modals';

export const WithAuthModals: FC = () => {
  const { modalsToggleConfig, teamsConfig } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      modalsToggleConfig: state.modalsToggleConfig,
      teamsConfig: state.teamsConfig,
    }))
  );

  return (
    <>
      <CommonModals />
      {modalsToggleConfig.subscriptionModals.basicToStandardModal && (
        <BasicToStandardModal />
      )}
      {modalsToggleConfig.subscriptionModals.proModal && <ProPlanModal />}

      {modalsToggleConfig.dailyLimitModals.dailyLimit && <DailyLimitModal />}
      {modalsToggleConfig.dailyLimitModals.discountModal && <DiscountModal />}
      {teamsConfig.isEnabled && (
        <>
          <CreateTeamModal />
          <JoinTeamModal />
          <InviteMemberModal />
          <InvalidInviteLinkDialog />
          <InsufficientCreditsModal />
          <BuyCreditsModal />
          <CreditsAddedModal />
        </>
      )}
    </>
  );
};
