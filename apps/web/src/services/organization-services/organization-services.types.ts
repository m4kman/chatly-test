export interface OrganizationCreditsResponse {
  message: string;
  tokens: OrganizationCredits[];
  total: number;
}

export interface OrganizationCredits {
  balance: number;
  id: number;
  plan_id: number;
}
