'use client';

import { Tabs } from '@repo/ui/tabs';

import { Suspense } from 'react';
import { useMiniAppCategoryQueryState } from '@/hooks/mini-apps/use-mini-app-category-query-state';

import { AllMiniAppsBody } from './all-mini-apps-body';
import { AllMiniAppsHeader } from './all-mini-apps-header';
import { AllMiniAppsHeaderSkeleton } from './all-mini-apps-header/all-mini-apps-header-skeleton';

export const AllMiniApps = () => {
  const [activeTabId, setActiveTabId] = useMiniAppCategoryQueryState();

  return (
    <Tabs
      value={activeTabId.toString()}
      onValueChange={(value) => setActiveTabId(Number(value))}
      className="flex flex-col gap-4"
    >
      <Suspense fallback={<AllMiniAppsHeaderSkeleton />}>
        <AllMiniAppsHeader />
      </Suspense>
      <AllMiniAppsBody activeTabId={activeTabId} />
    </Tabs>
  );
};
