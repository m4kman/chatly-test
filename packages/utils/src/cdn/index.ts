import { clientEnv } from '@repo/env/client';

export enum CDN {
  CHATLY = 'chatly',
  PROFILE_IMAGE = 'profile-image',
}

/**
 * Get the CDN URL for the given path
 * @param path - The path to the file
 * @param options - The options for the CDN
 * @param options.cdn - The cdn to use
 * @returns The CDN URL
 */
export const getCDNUrl = (
  path: string,
  options: { cdn: CDN } = { cdn: CDN.CHATLY }
) => {
  const { cdn } = options;

  switch (cdn) {
    case CDN.CHATLY:
      return new URL(
        `${clientEnv.NEXT_PUBLIC_CDN_BUCKET_PATH}/${path}`,
        clientEnv.NEXT_PUBLIC_APP_CDN_URL
      ).href;
    case CDN.PROFILE_IMAGE:
      return new URL(
        `profile-image/${path}`,
        clientEnv.NEXT_PUBLIC_PROFILE_IMAGE_CDN
      ).href;
    default:
      return path;
  }
};
