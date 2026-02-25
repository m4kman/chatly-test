import type { FC } from 'react';
import type { MiniAppViewMode } from '../../mini-app-page/mini-app-page.types';

import { cn } from '@repo/ui/cn';
import { useMemo } from 'react';

import { MINI_APP_VIEW_MODE } from '@/constants/mini-apps';
import { MainAppToolsSectionSkeleton } from './main-app-tools-section-skeleton';
import { MiniAppFaqSectionSkeleton } from './mini-app-faq-section-skeleton';
import { MiniAppGenerationStepsSkeleton } from './mini-app-generation-steps-skeleton';
import { MiniAppHeroSectionSkeleton } from './mini-app-hero-section-skeleton';
import { MiniAppSheetHeaderSkeleton } from './mini-app-sheet-header-skeleton';
import { MiniAppSubscriptionSectionSkeleton } from './mini-app-subscription-section-skeleton';
import { MiniAppsTabsSectionSkeleton } from './mini-app-tabs-section-skeleton';
import { MiniAppTestimonialsSectionSkeleton } from './mini-app-testimonials-section-skeleton';
import { MiniAppZFoldSectionSkeleton } from './mini-app-z-fold-section-skeleton';

interface MiniAppPageSkeletonProps {
  miniAppViewMode: MiniAppViewMode;
}

export const MiniAppPageSkeleton: FC<MiniAppPageSkeletonProps> = ({
  miniAppViewMode,
}) => {
  const isPageView = miniAppViewMode === MINI_APP_VIEW_MODE.PAGE;

  const paddingClasses = useMemo(
    () => (isPageView ? 'px-4 tablet:px-6 xl:px-[248px]' : 'px-4 tablet:px-0'),
    [isPageView]
  );
  const maxWidthClasses = useMemo(
    () => (isPageView ? 'mx-auto max-w-[1168px]' : ''),
    [isPageView]
  );

  return (
    <div
      className={cn(
        'flex min-h-full w-full flex-col items-start gap-8 pt-4 tablet:pt-16',
        {
          'scrollbar-none overflow-y-auto pt-0 tablet:pt-0': !isPageView,
        }
      )}
    >
      <div className="flex w-full flex-col items-start gap-8">
        {miniAppViewMode === MINI_APP_VIEW_MODE.SHEET && (
          <MiniAppSheetHeaderSkeleton />
        )}
        <MiniAppHeroSectionSkeleton
          isPageView={isPageView}
          maxWidthClasses={maxWidthClasses}
          className={paddingClasses}
        />

        <div className="flex w-full flex-col gap-8">
          <div className={cn('flex w-full flex-col gap-8', paddingClasses)}>
            <MiniAppGenerationStepsSkeleton className={maxWidthClasses} />

            <MainAppToolsSectionSkeleton className={maxWidthClasses} />
            {isPageView && (
              <>
                <MiniAppZFoldSectionSkeleton className={maxWidthClasses} />
                <MiniAppsTabsSectionSkeleton className={maxWidthClasses} />
                <MiniAppSubscriptionSectionSkeleton
                  className={maxWidthClasses}
                />
                <MiniAppTestimonialsSectionSkeleton
                  className={maxWidthClasses}
                />
                <MiniAppFaqSectionSkeleton className={maxWidthClasses} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
