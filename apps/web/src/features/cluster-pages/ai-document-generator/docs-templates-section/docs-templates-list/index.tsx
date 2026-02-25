'use client';

import type { FC } from 'react';
import type { DocsTemplate } from '@/types/strapi/docs-template';
import { Button } from '@repo/ui/button';

import { Tabs, TabsList, TabsTrigger } from '@repo/ui/tabs';

import { DocsTemplateItem } from './docs-template-item';
import { DocsTemplatesItemsSkeleton } from './docs-templates-skeleton';
import { useDocsTemplatesList } from './use-docs-templates-list';

interface DocsTemplatesListProps {
  categories: string[];
  initialDocsTemplates: DocsTemplate[];
  loadMoreButtonText: string;
  isCategoryPage: boolean;
  docTemplateCategoryToShow?: string;
}

export const DocsTemplatesList: FC<DocsTemplatesListProps> = ({
  categories,
  initialDocsTemplates,
  loadMoreButtonText,
  isCategoryPage,
  docTemplateCategoryToShow,
}) => {
  const {
    selectedCategory,
    handleSelectCategory,
    templateCategories,
    docsTemplates,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
  } = useDocsTemplatesList({
    categories,
    initialDocsTemplates,
    docTemplateCategoryToShow,
    isCategoryPage,
  });

  return (
    <div className="flex w-full flex-col items-center justify-center gap-8 tablet:gap-12 desktop-sm:gap-16">
      {!isCategoryPage && (
        <div className="mx-auto w-fit max-w-[calc(100dvw-64px)] rounded-full bg-primary tablet:border tablet:border-primary tablet:px-4 tablet:py-3 desktop-sm:max-w-[1140px]">
          <Tabs
            value={selectedCategory}
            onValueChange={handleSelectCategory}
            className="w-full shadow-none"
          >
            <TabsList className="gap-3 border-none px-0">
              {templateCategories.map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  // TODO: Fix detached tab component here once variants are created
                  className="h-8 rounded-full px-4 py-1.5 text-label-md font-medium text-secondary capitalize hover:bg-fill-secondary hover:text-primary data-[state=active]:bg-fill-secondary data-[state=active]:text-primary"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      )}

      <div className="mx-auto grid w-full max-w-[1238px] grid-cols-2 gap-6 tablet:gap-8 desktop-sm:grid-cols-3">
        {isPending ? (
          <DocsTemplatesItemsSkeleton />
        ) : (
          docsTemplates.map((template) => (
            <DocsTemplateItem key={template.id} {...template} />
          ))
        )}
      </div>

      {hasNextPage && (
        <Button
          size="xl"
          shape="pill"
          variant="primary"
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? 'Loading...' : loadMoreButtonText}
        </Button>
      )}
    </div>
  );
};
