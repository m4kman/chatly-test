import type { ClusterPagesHeaderConfig } from '@repo/types/remote-config';
import type { FC } from 'react';
import type { ClusterPagesNavbarDropdownType } from '@/types/cluster-pages/navbar';
import { ChevronDownIcon } from '@repo/icons/chevron-down';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AccordionTriggerIcon,
} from '@repo/ui/accordion';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuIcon,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { ClusterPageNavbarMenuItemType } from '@/types/cluster-pages/navbar';

import { NavbarMenuItemTypeContent } from './navbar-menu-item-type-content';

interface NavbarMenuItemTypeProps {
  type: ClusterPageNavbarMenuItemType;
  navItem: ClusterPagesHeaderConfig['navbar'][number];
  productDropdown: ClusterPagesNavbarDropdownType;
  aiToolsDropdown: ClusterPagesNavbarDropdownType;
}

export const NavbarMenuItemType: FC<NavbarMenuItemTypeProps> = ({
  type,
  navItem,
  productDropdown,
  aiToolsDropdown,
}) => {
  switch (type) {
    case ClusterPageNavbarMenuItemType.ACCORDION: {
      return (
        <Accordion type="single" collapsible>
          <AccordionItem value={navItem.name} className="bg-primary p-0">
            <AccordionTrigger className="bg-primary px-3 py-0 text-body-md font-medium text-primary">
              {navItem.name}
              <AccordionTriggerIcon>
                <ChevronDownIcon />
              </AccordionTriggerIcon>
            </AccordionTrigger>
            <AccordionContent className="px-3">
              <NavbarMenuItemTypeContent
                itemName={navItem.name}
                productDropdown={productDropdown}
                aiToolsDropdown={aiToolsDropdown}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      );
    }
    case ClusterPageNavbarMenuItemType.DROPDOWN:
    default: {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger className="p-3 text-body-md font-medium text-nowrap text-primary ring-0">
            {navItem.name}
            <DropdownMenuIcon className="stroke-[0.8] text-secondary" />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            sideOffset={25}
            alignOffset={navItem.name === 'Product' ? -50 : -250}
            align="start"
            side="bottom"
            className="p-0"
          >
            <NavbarMenuItemTypeContent
              itemName={navItem.name}
              productDropdown={productDropdown}
              aiToolsDropdown={aiToolsDropdown}
            />
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }
  }
};
