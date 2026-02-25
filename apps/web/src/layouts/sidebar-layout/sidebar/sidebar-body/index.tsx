import type { FC } from 'react';

import { SidebarContent, useSidebar } from '@/components/sidebar';

import { SidebarBodyContent } from './sidebar-body-content';

export const SidebarBody: FC = () => {
  const { handleSidebarClick } = useSidebar();
  return (
    <SidebarContent
      className="scrollbar-minimal w-full items-start gap-1 overflow-x-hidden px-2"
      onClick={handleSidebarClick}
    >
      <SidebarBodyContent />
    </SidebarContent>
  );
};
