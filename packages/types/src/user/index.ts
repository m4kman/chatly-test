export interface User {
  id: string;
  name: string;
  email: string;
  isVerified: boolean;
  isPassword: boolean;
  isAdmin: boolean;
  isImpersonated: boolean;
  profileImageKey: string | null;
  stripeCustomerId: string | null;
  username: string;
  settings: UserSettings;
}

export interface UserSettings {
  memoriesEnabled: boolean;
  selectedPersonality: string | null;
}
