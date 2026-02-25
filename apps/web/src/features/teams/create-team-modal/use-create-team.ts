'use client';

import type { CreateTeamStep } from './create-team-dialog.types';
import type { CreateTeamSchemaType } from '@/schemas/teams/create-team';
import { zodResolver } from '@hookform/resolvers/zod';

import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useShallow } from 'zustand/shallow';
import { toast } from '@/components/toast';
import { useOrganizationContext } from '@/contexts/organization-context';
import { useCreateOrganization } from '@/hooks/organization/use-create-organization';
import { computeGetOrganizationsQueryKey } from '@/hooks/organization/use-get-organizations';
import { useSendInvitation } from '@/hooks/organization/use-send-invitation';
import { CreateTeamKeys, CreateTeamSchema } from '@/schemas/teams/create-team';
import { extractHTTPClientErrorMessage } from '@/utils/error';
import { STEP_FIELDS, STEP_ORDER } from './teams.constants';

export const useCreateTeam = () => {
  const [currentStep, setCurrentStep] = useState<CreateTeamStep>(STEP_ORDER[0]);
  const { isOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.CREATE_TEAM_DIALOG),
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const {
    isPending: isPendingGetOrganizations,
    isLoading: isLoadingGetOrganizations,
  } = useOrganizationContext();
  const { mutate: createOrganization, isPending: isPendingCreateOrganization } =
    useCreateOrganization();
  const { isPending: isPendingSendInvitation } = useSendInvitation();

  const teamsConfig = useRemoteConfigStoreContext((state) => state.teamsConfig);
  const formHook = useForm<CreateTeamSchemaType>({
    resolver: zodResolver(CreateTeamSchema),
    defaultValues: {
      [CreateTeamKeys.NAME]: '',
      [CreateTeamKeys.DESCRIPTION]: '',
      [CreateTeamKeys.ICON]: undefined,
      [CreateTeamKeys.EMAILS]: [],
    },
  });

  const currentStepIndex = STEP_ORDER.indexOf(currentStep);
  const isLastStep = currentStepIndex === STEP_ORDER.length - 1;

  const queryClient = useQueryClient();

  const handleClose = useCallback(() => {
    setDialogOpen(DialogName.CREATE_TEAM_DIALOG, false);
    formHook.reset();
    setCurrentStep(STEP_ORDER[0]);
  }, [setDialogOpen, formHook]);

  const handleNext = async () => {
    const fieldsToValidate = STEP_FIELDS[currentStep] as Array<
      keyof CreateTeamSchemaType
    >;
    const isValid = await formHook.trigger(fieldsToValidate);

    if (!isValid) return;

    if (isLastStep) {
      formHook.handleSubmit((_data) => {
        handleClose();
      })();
    } else {
      const thumbnail = formHook.getValues(CreateTeamKeys.ICON);
      if (thumbnail) {
        createOrganization(
          {
            name: formHook.getValues(CreateTeamKeys.NAME),
            thumbnail,
          },
          {
            onSuccess: async () => {
              await queryClient.invalidateQueries({
                queryKey: computeGetOrganizationsQueryKey(),
              });
              setCurrentStep(STEP_ORDER[currentStepIndex + 1]);
            },
            onError: (error) => {
              toast.error(extractHTTPClientErrorMessage(error));
            },
          }
        );
      }
    }
  };

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) {
        handleClose();
      } else {
        setDialogOpen(DialogName.CREATE_TEAM_DIALOG, true);
      }
    },
    [handleClose, setDialogOpen]
  );

  return {
    currentStep,
    setCurrentStep,
    formHook,
    isLastStep,
    handleClose,
    handleNext,
    handleOpenChange,
    isOpen,
    teamsConfig,
    isPendingCreateOrganization:
      isPendingCreateOrganization ||
      isPendingGetOrganizations ||
      isLoadingGetOrganizations,
    isPendingSendInvitation,
  };
};
