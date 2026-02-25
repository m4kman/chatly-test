import type { User } from '@repo/types/user';

const TRANSLATIONCLASSES = {
  default:
    'tablet:-translate-y-[calc(50vh-50%-var(--navbar-height)/2+0.5rem+0.5rem)]',
  banner:
    'tablet:-translate-y-[calc(50vh-50%-var(--navbar-height)/2+0.5rem+var(--global-banner-height)/2+0.5rem)]',
  user: 'tablet:-translate-y-[calc(50vh-50%-var(--navbar-height)/2+0.5rem)]',
  bannerUser:
    'tablet:-translate-y-[calc(50vh-50%-var(--navbar-height)/2+0.5rem+var(--global-banner-height)/2)]',
  dashboard:
    '-translate-y-[calc(40dvh-50%-var(--navbar-height)/2+0.5rem)] tablet:-translate-y-[calc(40vh-50%-var(--navbar-height)/2+0.5rem+0.5rem)]',
  dashboardBanner:
    '-translate-y-[calc(40dvh-50%-var(--navbar-height)/2+0.5rem+var(--global-banner-height)/2)] tablet:-translate-y-[calc(40vh-50%-var(--navbar-height)/2+0.5rem+var(--global-banner-height)/2+0.5rem)]',
  dashboardUser:
    '-translate-y-[calc(40dvh-50%-var(--navbar-height)/2+0.5rem)] tablet:-translate-y-[calc(40vh-50%-var(--navbar-height)/2+0.5rem)]',
  dashboardBannerUser:
    '-translate-y-[calc(40dvh-50%-var(--navbar-height)/2+0.5rem+var(--global-banner-height)/2)] tablet:-translate-y-[calc(40vh-50%-var(--navbar-height)/2+0.5rem+var(--global-banner-height)/2)]',
} as const;

type TranslationKey = keyof typeof TRANSLATIONCLASSES;

const getTranslationKey = (
  showModelDashboard: boolean,
  isBannerVisible: boolean,
  hasUser: boolean
): TranslationKey => {
  if (showModelDashboard) {
    if (!isBannerVisible && hasUser) return 'dashboardBannerUser';
    if (!isBannerVisible) return 'dashboardBanner';
    if (hasUser) return 'dashboardUser';
    return 'dashboard';
  }

  if (!isBannerVisible && hasUser) return 'bannerUser';
  if (!isBannerVisible) return 'banner';
  if (hasUser) return 'user';
  return 'default';
};

export const getPromptBoxTranslationClasses = (
  showNewChat: boolean,
  showModelDashboard: boolean,
  isBannerVisible: boolean,
  user: User | null
): string => {
  if (!showNewChat) return '';

  const key = getTranslationKey(showModelDashboard, isBannerVisible, !!user);
  return TRANSLATIONCLASSES[key];
};
