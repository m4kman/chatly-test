import type { ClusterPagesHeaderConfig } from '@repo/types/remote-config';
import type { FC } from 'react';
import { ClusterPageHeaderNavbarItemType } from '@repo/types/remote-config';
import { Button } from '@repo/ui/button';
import Link from 'next/link';

import { ClusterPageNavbarMenuItemType } from '@/types/cluster-pages/navbar';

import { NavbarMenuItemType } from '../../common/navbar-menu-item-type';
import { useNavbarMenuItem } from '../../use-navbar-menu-item';

interface NavbarMenuItemProps {
  navItem: ClusterPagesHeaderConfig['navbar'][number];
  clusterPagesHeaderConfig: ClusterPagesHeaderConfig;
  onCloseMobileNavItem: () => void;
}

export const MobileNavbarMenuItem: FC<NavbarMenuItemProps> = ({
  navItem,
  clusterPagesHeaderConfig,
  onCloseMobileNavItem,
}) => {
  const { productDropdown, aiToolsDropdown, toggleSubscriptionDialog } =
    useNavbarMenuItem(clusterPagesHeaderConfig);

  switch (navItem.type) {
    case ClusterPageHeaderNavbarItemType.POPUP: {
      return (
        <Button
          variant="none"
          className="block rounded-xl px-3 py-3 text-start text-body-md font-medium text-primary hover:bg-surface"
          onClick={() => {
            toggleSubscriptionDialog();
            onCloseMobileNavItem();
          }}
        >
          {navItem.name}
        </Button>
      );
    }
    case ClusterPageHeaderNavbarItemType.DROPDOWN: {
      return (
        <NavbarMenuItemType
          type={ClusterPageNavbarMenuItemType.ACCORDION}
          navItem={navItem}
          productDropdown={productDropdown}
          aiToolsDropdown={aiToolsDropdown}
        />
      );
    }

    case ClusterPageHeaderNavbarItemType.LINK:
    default: {
      return (
        <Link
          href={navItem.href}
          target={navItem.target}
          className="block rounded-xl px-3 py-3 text-body-md font-medium text-primary hover:bg-surface"
          onClick={() => onCloseMobileNavItem()}
        >
          {navItem.name}
        </Link>
      );
    }
  }
};
