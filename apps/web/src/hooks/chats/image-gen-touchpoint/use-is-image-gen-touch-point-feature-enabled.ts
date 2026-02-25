import { IMAGE_GEN_TOUCHPOINT_COUNT_REACHED_FLAG } from '@repo/constants/user-based-flags';

import { useUserBasedFlagsStoreContext } from '@/stores/user-based-flag-store';

export const useIsImageGenTouchPointFeatureEnabled = () => {
  const flags = useUserBasedFlagsStoreContext((state) => state.flags);

  return flags[IMAGE_GEN_TOUCHPOINT_COUNT_REACHED_FLAG] ?? true;
};
