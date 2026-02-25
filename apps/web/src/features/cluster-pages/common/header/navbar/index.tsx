import type { FC } from 'react';

import { DesktopNavbar } from './desktop-navbar';
import { MobileNavbar } from './mobile-navbar';

export const Navbar: FC = () => {
  return (
    <>
      <div className="hidden w-full desktop-sm:block">
        <DesktopNavbar />
      </div>
      <div className="flex w-full justify-between desktop-sm:hidden">
        <MobileNavbar />
      </div>
    </>
  );
};
