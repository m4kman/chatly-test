export const getLocalStorageBannerKey = ({
  banner,
  userId,
}: {
  banner: string;
  userId?: string;
}) => {
  return `${banner}-${userId}`;
};
