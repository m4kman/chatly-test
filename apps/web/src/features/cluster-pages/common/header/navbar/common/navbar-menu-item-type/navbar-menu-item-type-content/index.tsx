import type { FC } from 'react';

import type { ClusterPagesNavbarDropdownType } from '@/types/cluster-pages/navbar';
import { ClusterPageNavbarMenuItemTypeContent } from '@/types/cluster-pages/navbar';

import { AiToolsDropdown } from './ai-tools-dropdown';
import { ProductDropdown } from './product-dropdown';

interface NavbarMenuItemTypeContentProps {
  itemName: string;
  productDropdown: ClusterPagesNavbarDropdownType;
  aiToolsDropdown: ClusterPagesNavbarDropdownType;
}

export const NavbarMenuItemTypeContent: FC<NavbarMenuItemTypeContentProps> = ({
  itemName,
  productDropdown,
  aiToolsDropdown,
}) => {
  return itemName === ClusterPageNavbarMenuItemTypeContent.PRODUCT ? (
    <ProductDropdown productSections={productDropdown?.sections ?? []} />
  ) : (
    <AiToolsDropdown productSections={aiToolsDropdown?.sections ?? []} />
  );
};
