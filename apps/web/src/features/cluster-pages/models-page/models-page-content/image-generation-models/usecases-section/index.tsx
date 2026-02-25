'use client';

import type { FC } from 'react';

import type { ModelsUsecaseSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { useUsecasesSection } from './use-usecases-section';
import { UsecaseItem } from './usecase-item';
import { UsecasesTabsList } from './usecases-tabs-list';

export const UsecasesSection: FC<ModelsUsecaseSection> = ({
  title,
  subtitle,
  usecaseTabs,
  usecases,
}) => {
  const { activeTab, handleTabClick, activeTabContent } = useUsecasesSection({
    usecaseItems: usecases,
    usecaseTabs,
  });

  return (
    <div className="flex flex-col items-center justify-center gap-6 px-4 py-8 tablet:p-12 desktop-sm:p-20 desktop:px-[164px]">
      <div className="mx-auto flex max-w-[1408px] flex-col items-center gap-4 text-center">
        <h2 className="text-heading-sm font-semibold tablet:text-heading-lg desktop-sm:text-display-xs">
          {title}
        </h2>
        <p className="text-body-md text-secondary tablet:text-heading-xs">
          {subtitle}
        </p>
      </div>
      <p className="animate-gradient-flow bg-[linear-gradient(93deg,#EC4899_0.23%,#FF6767_24.01%,#FF9898_32.09%,#8D91FF_43.98%,#DA4EFF_68.23%,#9D36FF_99.15%,#EC4899_100%)] bg-size-[180%_100%] bg-clip-text text-body-md font-semibold text-transparent tablet:text-body-lg laptop:text-heading-xs xl:text-heading-sm">
        Common Usecases
      </p>
      <div className="flex w-full flex-col items-center justify-center gap-8 tablet:gap-14">
        <UsecasesTabsList
          usecaseTabs={usecaseTabs}
          activeTab={activeTab}
          onTabClick={handleTabClick}
        />
        {activeTabContent && (
          <UsecaseItem activeTabContent={activeTabContent} />
        )}
      </div>
    </div>
  );
};
