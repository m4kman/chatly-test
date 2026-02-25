export interface CreateUserPersonalityParams {
  name: string;
  occupation: string;
  traits: string;
  additionalContext: string;
  presetName: string;
}

export interface UpdateUserPersonalityParmas extends CreateUserPersonalityParams {
  id: string;
}

export interface UserPersonalityDetails {
  name: string;
  occupation: string;
  traits: string;
  additional_context: string;
  preset_name: string;
}

export interface UserPersonality {
  id: string;
  user_id: number;
  preferences: UserPersonalityDetails;
  created_at: string;
  updated_at: string;
}

export interface GetUserPersonalitiesResponse {
  preferences: UserPersonality[] | null;
}

export interface UpdateUserSettingsParams {
  memoryEnabled?: boolean;
  selectedPersonalization?: string;
}

export interface UpdateUserSettingsPayload {
  memories_enabled?: boolean;
  selected_personalization?: string;
}

export interface GetUserSettingsResponse {
  memories_enabled: boolean;
  selected_personalization: string | null;
}

export interface GetFreeUserQuotaResponse {
  features: Array<{
    version: string;
    path: string;
    full_path: string;
    consumed: number;
    limit: number;
  }>;
}
