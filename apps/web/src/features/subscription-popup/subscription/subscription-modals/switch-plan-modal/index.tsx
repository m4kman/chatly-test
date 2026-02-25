'use client';

import type { SubscriptionPlanItemType } from '@repo/types/subscription';
import type { FC } from 'react';
import { Dialog } from '@repo/ui/dialog';
import { Tabs, TabsContent } from '@repo/ui/tabs';

import { ChangePlanError } from '@/features/subscription-popup/subscription/subscription-modals/common/change-plan-error';
import { ChangePlanSuccess } from '@/features/subscription-popup/subscription/subscription-modals/common/change-plan-success';

import { ChooseTimeFrame } from './choose-time-frame';
import { RemoveMembers } from './remove-members';
import { SwitchImmediate } from './switch-immediate';
import { SwitchLater } from './switch-later';
import { SWITCH_OPTIONS, SWITCH_TABS } from './upgrade-plan-modal.utils';
import { useSwitchPlanModal } from './use-switch-plan-modal';

interface SwitchPlanModalProps {
  changeToPlan: SubscriptionPlanItemType;
}

export const SwitchPlanModal: FC<SwitchPlanModalProps> = ({ changeToPlan }) => {
  const {
    isOpen,
    onOpenChangeHandler,
    currentTab,
    setCurrentTab,
    setErrorMutate,
    closeHandler,
    selectedTimeFrame,
    setSelectedTimeFrame,
    isChangingPlan,
    isSwitchPlanImmediately,
    tryAgainHandler,
    currentSubscription,
    prorationResponse,
    isProrationLoading,
    isProrationError,
    needsMemberRemoval,
  } = useSwitchPlanModal({ changeToPlan });

  return (
    <Dialog onOpenChange={onOpenChangeHandler} open={isOpen}>
      <Tabs
        value={currentTab}
        onValueChange={(curr) => {
          setCurrentTab(curr);
          if (
            curr === SWITCH_TABS[SWITCH_OPTIONS.LATER] ||
            curr === SWITCH_TABS[SWITCH_OPTIONS.IMMEDIATE]
          ) {
            setErrorMutate(curr);
          }
        }}
      >
        <TabsContent value={SWITCH_TABS.OPTIONS}>
          <ChooseTimeFrame
            wishPlan={changeToPlan}
            currentSubscription={currentSubscription}
            closeHandler={closeHandler}
            moveToTab={setCurrentTab}
            selectedTimeFrame={selectedTimeFrame}
            setSelectedTimeFrame={setSelectedTimeFrame}
            prorationResponse={prorationResponse}
            isProrationLoading={isProrationLoading}
            isProrationError={isProrationError}
          />
        </TabsContent>
        <TabsContent value={SWITCH_TABS[SWITCH_OPTIONS.LATER]}>
          <SwitchLater
            moveToTab={setCurrentTab}
            changeToPlan={changeToPlan}
            needsMemberRemoval={needsMemberRemoval}
          />
        </TabsContent>
        <TabsContent value={SWITCH_TABS[SWITCH_OPTIONS.IMMEDIATE]}>
          <SwitchImmediate
            moveToTab={setCurrentTab}
            changeToPlan={changeToPlan}
          />
        </TabsContent>
        <TabsContent value={SWITCH_TABS.REMOVE_MEMBERS}>
          <RemoveMembers
            changeToPlan={changeToPlan}
            moveToTab={setCurrentTab}
            closeHandler={closeHandler}
          />
        </TabsContent>
        <TabsContent value={SWITCH_TABS.SUCCESS}>
          <ChangePlanSuccess
            closeHandler={closeHandler}
            currentSubscription={currentSubscription!}
            changeToPlan={changeToPlan}
          />
        </TabsContent>
        <TabsContent value={SWITCH_TABS.ERROR}>
          <ChangePlanError
            closeHandler={closeHandler}
            isLoading={isChangingPlan || isSwitchPlanImmediately}
            tryAgainHandler={tryAgainHandler}
          />
        </TabsContent>
      </Tabs>
    </Dialog>
  );
};
