import type { FC } from 'react';

import type { AppFeatureTemplatesSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import type { DocsTemplate } from '@/types/strapi/docs-template';

import { DocsTemplatesList } from './docs-templates-list';

interface DocsTemplatesSectionProps extends AppFeatureTemplatesSection {
  categories: string[];
  initialDocsTemplates: DocsTemplate[];
  isCategoryPage?: boolean;
}

export const DocsTemplatesSection: FC<DocsTemplatesSectionProps> = ({
  title,
  subtitle,
  categories,
  initialDocsTemplates,
  loadMoreButtonText,
  isCategoryPage = false,
  docTemplateCategoryToShow,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-8 px-4 py-8 tablet:gap-12 tablet:px-8 tablet:py-12 desktop-sm:gap-20 desktop-sm:p-24 xl:px-32">
      <div className="mx-auto flex max-w-[1248px] flex-col items-center gap-3 text-center tablet:gap-5">
        <h2 className="text-heading-sm font-semibold tablet:text-heading-xl desktop-sm:text-display-xs">
          {title}
        </h2>
        <p className="text-body-xs text-secondary tablet:text-body-sm desktop-sm:text-heading-xs">
          {subtitle}
        </p>
      </div>
      <DocsTemplatesList
        categories={categories}
        initialDocsTemplates={initialDocsTemplates}
        loadMoreButtonText={loadMoreButtonText}
        isCategoryPage={isCategoryPage}
        docTemplateCategoryToShow={docTemplateCategoryToShow}
      />
    </div>
  );
};
