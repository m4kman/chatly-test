'use client';

import type { FC } from 'react';

import type { Chat } from '@/types/chat-history';
import { FeatureList } from '@repo/constants/features';
import { ChevronLeftIcon } from '@repo/icons/chevron-left';
import { ChevronRightIcon } from '@repo/icons/chevron-right';
import { Button } from '@repo/ui/button';

import { RecentProjectItem } from './recent-projects-item';
import { RecentProjectsSkeleton } from './recent-projects-skeleton';
import { RecentProjectSkeletonCard } from './recent-projects-skeleton-card';
import { useRecentProjects } from './use-recent-projects';

export const RecentProjects: FC = () => {
  const {
    recentProjects,
    isDuplicating,
    isLoading,
    emblaRef,
    canScrollPrev,
    canScrollNext,
    scrollPrev,
    scrollNext,
    handleViewAll,
  } = useRecentProjects();

  if (isLoading) {
    return <RecentProjectsSkeleton />;
  }

  if (!recentProjects || recentProjects.length === 0) {
    return null;
  }

  return (
    <div className="flex w-full flex-col gap-4 pb-6">
      <div className="flex w-full justify-between">
        <h2 className="text-body-md font-medium text-primary tablet:text-body-lg">
          Recent Documents
        </h2>
        {recentProjects.length > 8 && (
          <Button
            variant="ghost"
            size="sm"
            className="text-primary"
            onClick={handleViewAll}
          >
            View all
          </Button>
        )}
      </div>
      <div className="relative h-[163px] w-full overflow-visible">
        <div className="w-full overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
            {isDuplicating && <RecentProjectSkeletonCard />}
            {recentProjects.map((project: Chat) => (
              <RecentProjectItem
                key={project.chat_id}
                chatId={project.chat_id}
                title={project.title}
                group="Recent"
                isPinned={project.pinned}
                feature={FeatureList.AI_DOCS}
                thumbnail={project.thumbnail}
                updatedAt={project.updated_at}
              />
            ))}
          </div>
        </div>
        {canScrollPrev && (
          <>
            <div className="absolute top-0 left-0 z-10 h-full w-36 bg-linear-to-r from-[rgb(var(--bg-primary))] from-30% to-transparent" />
            <div className="absolute top-1/2 left-0 z-20 -translate-y-1/2">
              <Button
                variant="icon-ghost"
                size="icon-xl"
                shape="pill"
                onClick={scrollPrev}
              >
                <ChevronLeftIcon />
              </Button>
            </div>
          </>
        )}
        {canScrollNext && (
          <>
            <div className="absolute top-0 right-0 z-10 h-full w-36 bg-linear-to-l from-[rgb(var(--bg-primary))] from-30% to-transparent" />
            <div className="absolute top-1/2 right-0 z-20 -translate-y-1/2">
              <Button
                variant="icon-ghost"
                size="icon-xl"
                shape="pill"
                onClick={scrollNext}
              >
                <ChevronRightIcon />
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
