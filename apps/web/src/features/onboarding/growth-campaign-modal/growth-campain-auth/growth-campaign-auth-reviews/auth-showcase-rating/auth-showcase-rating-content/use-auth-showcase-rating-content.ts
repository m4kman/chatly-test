import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

export const useAuthShowcaseRatingContent = () => {
  const authShowcaseRatingContentData = useRemoteConfigStoreContext(
    (state) => state.authShowcaseRatingContent
  );
  return {
    authShowcaseRatingContentData,
  };
};
