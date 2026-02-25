import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

import { SidebarRoot, useSidebar } from '@/components/sidebar';

import { SidebarBody } from './sidebar-body';
import { SidebarFooterWrapper } from './sidebar-footer-wrapper';
import { SidebarHeaderWrapper } from './sidebar-header-wrapper';

export const Sidebar: FC = () => {
  const { isSidebarOpen } = useSidebar();

  return (
    <SidebarRoot
      side="left"
      collapsible="icon"
      variant="sidebar"
      className={cn('border-r border-primary', {
        'cursor-e-resize': !isSidebarOpen,
        'cursor-w-resize': isSidebarOpen,
      })}
    >
      <SidebarHeaderWrapper />
      <SidebarBody />
      <SidebarFooterWrapper />
    </SidebarRoot>
  );
};
