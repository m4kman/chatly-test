import type { SCREEN_BREAKPOINTS } from '@repo/constants/screen-breakpoints';

export interface CalculateAdjustedDimensionsParams {
  containerWidth: number;
  containerHeight: number;
  breakpointDimensionAdjustments: Record<
    keyof typeof SCREEN_BREAKPOINTS,
    { height: number; width: number }
  >;
}

export interface GetRequiredWitdthByAspectRatioParams {
  aspectRatio: number;
  containerAdjustedWidth: number;
  containerAdjustedHeight: number;
}
