import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { cookies } from 'next/headers';
import { getMe } from '@/services/auth-services/user';
import { getUserSettings } from '@/services/user';
import { getAuthHeader } from '@/utils/auth/common';

export const fetchUserWithSettings = async () => {
  try {
    const bearerToken =
      (await cookies()).get(COOKIE_KEYS.IMPERSONATE_USER_TOKEN)?.value ??
      (await cookies()).get(COOKIE_KEYS.TOKEN)?.value ??
      '';

    if (!bearerToken) {
      return null;
    }

    const authHeader = getAuthHeader(bearerToken);

    const [userInfo, settings] = await Promise.all([
      getMe(authHeader),
      getUserSettings(authHeader),
    ]);

    userInfo.isPassword =
      (await cookies()).get(COOKIE_KEYS.IS_PASSWORD)?.value === 'true';

    const user = {
      ...userInfo,
      settings: {
        memoriesEnabled: settings.memories_enabled,
        selectedPersonality: settings.selected_personalization,
      },
    };

    return user;
  } catch {
    return null;
  }
};
