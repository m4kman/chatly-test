import type {
  UserBasedFlagKey,
  UserBasedFlagMap,
} from '@repo/constants/user-based-flags';

export interface UserBasedFlagsStore {
  flags: UserBasedFlagMap;
  setFlag: (flagName: UserBasedFlagKey, value: boolean) => void;
}
