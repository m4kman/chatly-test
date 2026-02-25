import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';

import { SidebarLayout } from '@/layouts/sidebar-layout';

const Layout: FC<PropsWithChildren> = ({ children }) => {
  return <SidebarLayout>{children}</SidebarLayout>;
};

export default Layout;
