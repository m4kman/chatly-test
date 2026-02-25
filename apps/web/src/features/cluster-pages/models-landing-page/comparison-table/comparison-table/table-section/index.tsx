import type { FC } from 'react';

import type { Section } from '@/types/strapi/cluster-pages/cluster-page-components';

import { TableRow } from '../table-row';

export const TableSection: FC<Section> = ({ heading, rows }) => {
  return (
    <div className="flex w-full flex-col items-center justify-center py-2">
      <p className="sticky top-[calc(var(--landing-page-navbar-height)+92px)] z-10 flex h-14 w-full items-center border-b border-primary bg-white text-left text-body-sm font-semibold text-primary laptop:text-body-md desktop:text-body-lg">
        {heading}
      </p>
      <div className="flex w-full flex-col items-center justify-center">
        {rows.map(({ title, cellValues }) => (
          <TableRow key={title} title={title} values={cellValues} />
        ))}
      </div>
    </div>
  );
};
