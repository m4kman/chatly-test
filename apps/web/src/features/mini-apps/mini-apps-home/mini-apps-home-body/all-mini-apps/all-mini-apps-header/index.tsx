import type { FC } from 'react';

import { TabsList, TabsTrigger } from '@repo/ui/tabs';

import { useAllMiniAppsHeader } from './use-all-mini-apps-header';

export const AllMiniAppsHeader: FC = () => {
  const { miniAppCategories } = useAllMiniAppsHeader();

  return (
    <TabsList className="gap-3 border-none px-0">
      {miniAppCategories.map((category) => (
        <TabsTrigger
          key={category.id}
          value={category.id.toString()}
          // TODO: Fix detached tab component here once variants are created
          className="h-8 rounded-full px-4 py-1.5 text-label-md font-medium text-secondary capitalize hover:bg-fill-secondary hover:text-primary data-[state=active]:bg-fill-secondary data-[state=active]:text-primary"
        >
          {category.label}
        </TabsTrigger>
      ))}
    </TabsList>
  );
};
