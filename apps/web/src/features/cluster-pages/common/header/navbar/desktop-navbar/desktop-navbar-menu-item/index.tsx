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
}

export const DesktopNavbarMenuItem: FC<NavbarMenuItemProps> = ({
  navItem,
  clusterPagesHeaderConfig,
}) => {
  const { productDropdown, aiToolsDropdown, lenis, toggleSubscriptionDialog } =
    useNavbarMenuItem(clusterPagesHeaderConfig);

  switch (navItem.type) {
    case ClusterPageHeaderNavbarItemType.POPUP: {
      return (
        <Button
          variant="none"
          className="hidden h-12 p-3 text-body-sm font-medium text-primary tablet:block desktop-sm:text-body-md"
          onClick={() => {
            toggleSubscriptionDialog();
          }}
        >
          {navItem.name}
        </Button>
      );
    }
    case ClusterPageHeaderNavbarItemType.DROPDOWN: {
      return (
        <NavbarMenuItemType
          type={ClusterPageNavbarMenuItemType.DROPDOWN}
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
          onClick={() =>
            navItem.href.startsWith('#') &&
            lenis?.scrollTo(navItem.href, { offset: -90 })
          }
          className="hidden p-3 text-body-sm font-medium text-primary tablet:block desktop-sm:text-body-md"
          target={navItem.target}
        >
          {navItem.name}
        </Link>
      );
    }
  }
};
