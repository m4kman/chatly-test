import type { CREATE_TEAM_STEPS } from './teams.constants';

export type CreateTeamStep =
  (typeof CREATE_TEAM_STEPS)[keyof typeof CREATE_TEAM_STEPS];
