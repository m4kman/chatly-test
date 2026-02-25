import { SCREEN_BREAKPOINTS } from '@repo/constants/screen-breakpoints';
import { useMediaQuery } from 'usehooks-ts';

export const useIsDesktop = () => {
  return useMediaQuery(`(min-width: ${SCREEN_BREAKPOINTS.desktop})`);
};

export const useIsLaptop = () => {
  return useMediaQuery(`(min-width: ${SCREEN_BREAKPOINTS.laptop})`);
};

export const useIsDesktopSmall = () => {
  return useMediaQuery(`(min-width: ${SCREEN_BREAKPOINTS['desktop-sm']})`);
};

export const useIsTablet = () => {
  return useMediaQuery(`(min-width: ${SCREEN_BREAKPOINTS.tablet})`);
};

export const useIsMobile = () => {
  return useMediaQuery(`(min-width: ${SCREEN_BREAKPOINTS.mobile})`);
};
export const useIsOnlyTablet = () => {
  return useMediaQuery(
    `(min-width: ${SCREEN_BREAKPOINTS.tablet}) and (max-width: calc(${SCREEN_BREAKPOINTS.laptop} - 1px))`
  );
};

export const useIsOnlyMobile = () => {
  return useMediaQuery(
    `(min-width: ${SCREEN_BREAKPOINTS.mobile}) and (max-width: calc(${SCREEN_BREAKPOINTS.tablet} - 1px))`
  );
};

export const useIsOnlyDesktopSmall = () => {
  return useMediaQuery(
    `(min-width: ${SCREEN_BREAKPOINTS['desktop-sm']}) and (max-width: calc(${SCREEN_BREAKPOINTS.desktop} - 1px))`
  );
};

export const useIsOnlyDesktop = () => {
  return useMediaQuery(
    `(min-width: ${SCREEN_BREAKPOINTS.desktop}) and (max-width: calc(${SCREEN_BREAKPOINTS.xl} - 1px))`
  );
};

export const useIsDesktopExtraLarge = () => {
  return useMediaQuery(`(min-width: ${SCREEN_BREAKPOINTS.xl})`);
};

export const useIsTabletOnly = () => {
  return useMediaQuery(
    `(min-width: ${SCREEN_BREAKPOINTS.tablet}) and (max-width: calc(${SCREEN_BREAKPOINTS.laptop} - 1px))`
  );
};

export const useIsDesktopSmallOnly = () => {
  return useMediaQuery(
    `(min-width: ${SCREEN_BREAKPOINTS['desktop-sm']}) and (max-width: calc(${SCREEN_BREAKPOINTS.desktop} - 1px))`
  );
};
