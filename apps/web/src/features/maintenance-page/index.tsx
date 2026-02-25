import type { FC } from 'react';
import { ThemeProvider } from 'next-themes';

import { googleSansFlex } from '@/layouts/root-layout/root-layout.utils';

import { MaintenanceContent } from './maintenace-content';

export const MaintenancePage: FC<{ endTime: string }> = ({ endTime }) => {
  return (
    <html lang="en">
      <body className={`${googleSansFlex.className} bg-primary antialiased`}>
        <ThemeProvider>
          <MaintenanceContent endTime={endTime} />
        </ThemeProvider>
      </body>
    </html>
  );
};
