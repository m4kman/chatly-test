import type { Subscription } from '@repo/types/subscription';
import type { User } from '@repo/types/user';

export interface LoginUser {
  token: string;
  user: User;
  refreshToken?: string | null;
  tokenExpiresIn?: number | null;
}

export type UserStateSubscription = Subscription;

export interface UserState {
  user: User | null;
  subscription: UserStateSubscription | null;
  hasSharedStripe: boolean;
  isSubscriptionHydrated: boolean;
  isExternalUser: boolean;
}

export interface UserAction {
  setUser: (user: User) => void;
  setSubscription: (subscription: Subscription) => void;
  logoutUser: () => void;
  loginUser: (user: LoginUser) => void;
}

export type UserStore = UserState & UserAction;
