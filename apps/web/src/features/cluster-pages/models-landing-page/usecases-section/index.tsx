'use client';

import type { FC } from 'react';
import type { ModelsUsecaseSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { cn } from '@repo/ui/cn';

import { useUsecasesScrollSpy } from './use-usecases-scroll-spy';
import { UsecaseCard } from './usecase-card';
import { UsecasesTabsList } from './usecases-tabs-list';

export const UsecasesSection: FC<ModelsUsecaseSection> = ({
  title,
  subtitle,
  usecaseTabs,
  usecases,
  shouldUseImages,
}) => {
  const {
    activeTabId,
    scrollToSpecificUsecaseCard,
    isSticky,
    usecasesListRef,
  } = useUsecasesScrollSpy({
    tabs: usecaseTabs,
  });

  return (
    <div className="px-4 py-8 tablet:px-12 tablet:py-16 laptop:px-14 laptop:py-20 desktop-sm:px-36">
      <div className="mx-auto flex max-w-[1068px] flex-col gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-heading-md font-semibold text-primary tablet:text-heading-lg laptop:text-display-xs">
            {title}
          </h2>
          <p className="text-label-md text-secondary laptop:text-heading-xs">
            {subtitle}
          </p>
        </div>

        <div
          className={cn('z-10 mx-auto w-full bg-white py-2', {
            'sticky top-(--landing-page-navbar-height)': isSticky,
          })}
        >
          <UsecasesTabsList
            usecaseTabs={usecaseTabs}
            activeTabId={activeTabId ?? 0}
            onTabClick={scrollToSpecificUsecaseCard}
          />
        </div>
        <div
          ref={usecasesListRef}
          className="flex flex-col gap-16 laptop:gap-24 desktop-sm:gap-32"
        >
          {usecases.map((usecase, index) => (
            <UsecaseCard
              key={usecase.id}
              index={index}
              {...usecase}
              shouldUseImages={shouldUseImages}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
