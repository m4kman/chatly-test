import type { SCREEN_BREAKPOINTS } from '@repo/constants/screen-breakpoints';

export const IMAGE_GEN_FULL_VIEW_BREAKPOINT_ADJUSTMENT: Record<
  keyof typeof SCREEN_BREAKPOINTS,
  { height: number; width: number }
> = {
  mobile: { width: 6, height: 3 },
  tablet: { width: 100, height: 150 },
  laptop: { width: 224, height: 150 },
  'desktop-sm': { width: 400, height: 150 },
  desktop: { width: 400, height: 150 },
  xl: { width: 56, height: 40 },
  '2xl': { width: 56, height: 40 },
  '3xl': { width: 56, height: 40 },
  '4xl': { width: 56, height: 40 },
};

export const IMAGE_GEN_FULL_VIEW_MAX_WIDTH = 1000;
