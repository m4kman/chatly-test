import type { UserBasedFlagKey } from '@repo/constants/user-based-flags';
import type { SidebarConfigOnClick } from '@repo/types/remote-config';
import type { MouseEvent } from 'react';

export interface HandleSidebarContentClickParams {
  onClick: SidebarConfigOnClick;
  featureFlag: UserBasedFlagKey | undefined;
  isProtected?: boolean;
  e: MouseEvent<HTMLDivElement | HTMLAnchorElement>;
}
