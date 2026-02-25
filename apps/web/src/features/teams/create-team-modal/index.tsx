'use client';

import type { FC } from 'react';
import type { CreateTeamStep } from './create-team-dialog.types';
import { ArrowRight } from '@repo/icons/arrow-right';
import { Button } from '@repo/ui/button';
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@repo/ui/dialog';
import { Form } from '@repo/ui/form';
import { Tabs, TabsContent } from '@repo/ui/tabs';

import { Spinner } from '@/components/spinner';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';

import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';
import { CreateTeamDetailsStep } from './create-team-form';
import { InviteMembersStep } from './invite-members-step';
import { CREATE_TEAM_STEPS } from './teams.constants';
import { useCreateTeam } from './use-create-team';

export const CreateTeamModal: FC = () => {
  const {
    currentStep,
    setCurrentStep,
    formHook,
    isLastStep,
    handleClose,
    handleNext,
    handleOpenChange,
    isOpen,
    teamsConfig,
    isPendingCreateOrganization,
    isPendingSendInvitation,
  } = useCreateTeam();

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        className="top-auto right-0 bottom-0 left-0 flex h-[85dvh] w-full max-w-none translate-x-0 translate-y-0 flex-col gap-6 overflow-y-auto rounded-t-3xl rounded-b-none border-none bg-surface-variant px-4 py-6 shadow-lg ring-0 outline-none tablet:top-1/2 tablet:right-auto tablet:bottom-auto tablet:left-1/2 tablet:max-h-[586px] tablet:max-w-[750px] tablet:-translate-x-1/2 tablet:-translate-y-1/2 tablet:overflow-clip tablet:rounded-3xl tablet:p-6 desktop-sm:max-w-[830px]"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Create Team"
          description="Create a new team to collaborate with colleagues"
        />

        <DialogHeader className="p-0">
          <DialogTitle className="text-heading-xs font-semibold text-primary desktop-sm:text-heading-md">
            {currentStep === CREATE_TEAM_STEPS.DETAILS
              ? 'Create Team'
              : 'Invite Members'}
          </DialogTitle>
          <DialogCloseButton className="[&>svg]:stroke-[1.5px]" />
        </DialogHeader>

        <Form {...formHook}>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-1 flex-col gap-6"
          >
            <Tabs
              value={currentStep}
              onValueChange={(v) => setCurrentStep(v as CreateTeamStep)}
              className="flex flex-1 flex-col"
            >
              <TabsContent value={CREATE_TEAM_STEPS.DETAILS} className="flex-1">
                <CreateTeamDetailsStep
                  control={formHook.control}
                  teamsConfig={teamsConfig}
                  isPendingCreateOrganization={isPendingCreateOrganization}
                />
              </TabsContent>
              <TabsContent value={CREATE_TEAM_STEPS.INVITE} className="flex-1">
                <InviteMembersStep
                  teamsConfig={teamsConfig}
                  formHook={formHook}
                  isPendingSendInvitation={isPendingSendInvitation}
                  currentStep={currentStep}
                />
              </TabsContent>
            </Tabs>

            <div className="flex items-center justify-between">
              <Button
                type="button"
                variant="secondary"
                size="md"
                className="hidden text-center tablet:block"
                disabled={
                  isPendingCreateOrganization || isPendingSendInvitation
                }
                onClick={handleClose}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                size="md"
                className="w-full tablet:w-auto"
                onClick={handleNext}
                disabled={
                  isPendingCreateOrganization || isPendingSendInvitation
                }
              >
                {isLastStep ? 'See your workspace' : 'Next'}
                {isPendingCreateOrganization || isPendingSendInvitation ? (
                  <Spinner className="size-4" />
                ) : (
                  <ArrowRight />
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
