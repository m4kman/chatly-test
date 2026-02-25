import type { CreateTeamStep } from './create-team-dialog.types';
import type { CreateTeamSchemaType } from '@/schemas/teams/create-team';

export const CREATE_TEAM_STEPS = {
  DETAILS: 'details',
  INVITE: 'invite',
} as const;

export const STEP_ORDER: CreateTeamStep[] = [
  CREATE_TEAM_STEPS.DETAILS,
  CREATE_TEAM_STEPS.INVITE,
];

export const STEP_LABELS: Record<CreateTeamStep, string> = {
  [CREATE_TEAM_STEPS.DETAILS]: 'Details',
  [CREATE_TEAM_STEPS.INVITE]: 'Invite Members',
};

/** Fields that must be valid before leaving a given step. */
export const STEP_FIELDS: Record<
  CreateTeamStep,
  (keyof CreateTeamSchemaType)[]
> = {
  [CREATE_TEAM_STEPS.DETAILS]: ['name'],
  [CREATE_TEAM_STEPS.INVITE]: [],
};

export const REQUEST_STATUS = {
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
} as const;
