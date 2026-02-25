import type { PropsWithChildren } from '@repo/types/common';

import type { FC } from 'react';

const Layout: FC<PropsWithChildren<{ sheet: React.ReactNode }>> = ({
  sheet,
  children,
}) => {
  return (
    <>
      {sheet}
      {children}
    </>
  );
};

export default Layout;
