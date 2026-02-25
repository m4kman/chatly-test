'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import ReactLenis from 'lenis/react';

const Layout: FC<PropsWithChildren> = ({ children }) => {
  return <ReactLenis root>{children}</ReactLenis>;
};

export default Layout;
