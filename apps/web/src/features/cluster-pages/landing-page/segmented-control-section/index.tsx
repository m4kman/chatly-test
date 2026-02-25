'use client';

import type { FC } from 'react';
import type { SegmentedControl } from '@/types/strapi/cluster-pages/cluster-page-components';

import Image from 'next/image';

import { SegmentedControlTabBar } from './segmented-control-tab-bar';
import { useSegmentedControlSection } from './use-segmented-control-section';

export const SegmentedControlSection: FC<SegmentedControl> = ({
  title,
  subtitle,
  tabs,
}) => {
  const { activeId, setActiveId, activeTab, tabBarTabs } =
    useSegmentedControlSection(tabs ?? []);

  return (
    <div className="flex flex-col items-center justify-center gap-8 px-4 py-20 tablet:gap-16 tablet:px-10 laptop:p-20 desktop:p-32">
      <div className="flex flex-col items-center justify-center gap-2 tablet:gap-3">
        <p className="text-heading-lg font-semibold text-primary tablet:text-heading-2xl laptop:text-heading-xl">
          {title}
        </p>
        <p className="text-center text-label-sm text-secondary tablet:text-body-md laptop:text-heading-xs">
          {subtitle}
        </p>
      </div>
      <div className="flex flex-col items-center justify-center gap-6 tablet:gap-10">
        <SegmentedControlTabBar
          tabs={tabBarTabs}
          active={activeId}
          setActive={setActiveId}
        />
        <div
          key={activeId}
          className="relative h-[241px] w-[343px] animate-zoom-in overflow-hidden rounded-2xl shadow-[0_10px_20px_0_#00000014] tablet:h-[484px] tablet:w-[688px] laptop:h-[608px] laptop:w-[864px] desktop:h-[720px] desktop:w-[1024px]"
        >
          <Image
            fill
            className="size-full object-contain"
            alt={activeTab?.title || ''}
            src={activeTab?.image.url || ''}
          />
        </div>
      </div>
    </div>
  );
};
