import type {
  CalculateAdjustedDimensionsParams,
  GetRequiredWitdthByAspectRatioParams,
} from './use-container-aspect-dimensions.types';
import { SCREEN_BREAKPOINTS } from '@repo/constants/screen-breakpoints';

import { typedObjectKeys } from '@repo/utils/object';

import { useIsDesktopSmall, useIsTablet } from '../media-query';

export const useContainerAspectDimensions = () => {
  const isDesktopSmallOnly = useIsDesktopSmall();
  const isTabletOnly = useIsTablet();
  /**
   * Adjusts container dimensions by breakpoint and returns the available container width/height
   */
  const calculateAdjustedDimensions = ({
    containerWidth,
    containerHeight,
    breakpointDimensionAdjustments,
  }: CalculateAdjustedDimensionsParams) => {
    const adjustmentKey = typedObjectKeys(SCREEN_BREAKPOINTS).find((key) => {
      const breakpoint = Number.parseInt(SCREEN_BREAKPOINTS[key], 10);
      return containerWidth < breakpoint;
    });

    const adjustment =
      breakpointDimensionAdjustments[adjustmentKey ?? 'desktop'];

    const adjustedWidth = containerWidth - (adjustment?.width ?? 0);
    const adjustedHeight = containerHeight - (adjustment?.height ?? 0);

    return { adjustedWidth, adjustedHeight };
  };

  /**
   * Given aspect ratio and container, determine max width & height for the image,
   * so it fits in the container and respects the aspect ratio.
   */
  const getAdjustedImageDimensions = ({
    aspectRatio,
    containerAdjustedWidth,
    containerAdjustedHeight,
  }: GetRequiredWitdthByAspectRatioParams) => {
    let adjustedWidth = containerAdjustedWidth;
    let adjustedHeight = containerAdjustedHeight;

    // Calculate width/height based on aspect ratio and screen size
    if (containerAdjustedWidth / aspectRatio <= containerAdjustedHeight) {
      // Constrain by width
      adjustedWidth = containerAdjustedWidth;
      adjustedHeight = containerAdjustedWidth / aspectRatio;
    } else {
      // Constrain by height
      adjustedHeight = containerAdjustedHeight;
      adjustedWidth = containerAdjustedHeight * aspectRatio;
    }

    // Scale the dimensions down a bit (e.g., 90% of calculated size)
    let SCALE_FACTOR = 1;
    if (isDesktopSmallOnly) {
      SCALE_FACTOR = 0.8;
    } else if (isTabletOnly) {
      SCALE_FACTOR = 0.9;
    }

    adjustedWidth *= SCALE_FACTOR;
    adjustedHeight *= SCALE_FACTOR;

    return {
      width: adjustedWidth,
      height: adjustedHeight,
    };
  };

  return { calculateAdjustedDimensions, getAdjustedImageDimensions };
};
