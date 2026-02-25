import { useGetFlatInfiniteMiniAppCategories } from '@/hooks/mini-apps/use-get-flat-infinite-mini-app-categories';

import { MiniAppsWithCategory } from './mini-apps-with-category';

export const AllMiniAppsListWithCategory = () => {
  const appCategories = useGetFlatInfiniteMiniAppCategories();
  return (
    <div className="flex w-full flex-col gap-6">
      {appCategories.map((category) => (
        <MiniAppsWithCategory
          key={category.id}
          categoryLabel={category.label}
          categoryId={category.id}
        />
      ))}
    </div>
  );
};
