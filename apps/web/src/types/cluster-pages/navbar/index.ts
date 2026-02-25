import type { ClusterPagesHeaderConfig } from '@repo/types/remote-config';

export type ClusterPagesNavbarDropdownType =
  | Extract<ClusterPagesHeaderConfig['navbar'][number], { type: 'dropdown' }>
  | undefined;

// Used for type of dropdown (Desktop Screen) or accordion (Mobile Screen) Component
export enum ClusterPageNavbarMenuItemType {
  DROPDOWN = 'dropdown',
  ACCORDION = 'accordion',
}

// Used for content of dropdown (Desktop Screen) or accordion (Mobile Screen)
export enum ClusterPageNavbarMenuItemTypeContent {
  PRODUCT = 'Product',
  AI_TOOLS = 'AI Tools',
}
