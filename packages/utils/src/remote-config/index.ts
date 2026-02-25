import type { RemoteConfigState } from './remote-config.types';

import { REVALIDATE_TAGS } from '@repo/constants/revalidate-tags';
import { unstable_cache as cache } from 'next/cache';

import { fetchRemoteConfigState } from './remote-config.utils';
import 'server-only';

/**
 * Fetches and caches the Firebase Remote Config template.
 * @returns RemoteConfigBase - Transformed remote config template.
 */
export const getRemoteConfigState: () => Promise<RemoteConfigState> = cache(
  fetchRemoteConfigState,
  [],
  {
    tags: [REVALIDATE_TAGS.REMOTE_CONFIG],
  }
);
