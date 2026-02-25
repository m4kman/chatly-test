import type { FC } from 'react';

import type { MiniAppViewMode } from '../../mini-app-page/mini-app-page.types';
import { cn } from '@repo/ui/cn';

import { MINI_APP_VIEW_MODE } from '@/constants/mini-apps';
import { MainAppToolsSection } from './main-app-tools-section';
import { MiniAppExploreRelatedAppsSection } from './mini-app-explore-related-apps-section';
import { MiniAppFaqSection } from './mini-app-faq-section';
import { MiniAppFooterSection } from './mini-app-footer-section';
import { MiniAppGenerationStepsSection } from './mini-app-generation-steps-section';
import { MiniAppSubscriptionSection } from './mini-app-subscription-section';
import { MiniAppsTabsSection } from './mini-app-tabs-section';
import { MiniAppTestimonialsSection } from './mini-app-testimonials-section';
import { MiniAppZFoldSection } from './mini-app-z-fold-section';

interface MiniAppSeoContentProps {
  miniAppViewMode: MiniAppViewMode;
}

export const MiniAppSeoContent: FC<MiniAppSeoContentProps> = ({
  miniAppViewMode,
}) => {
  return (
    <div className="flex w-full flex-col gap-8">
      <div
        className={cn('flex w-full flex-col gap-8', {
          'px-4 tablet:px-6 xl:px-[248px]':
            miniAppViewMode === MINI_APP_VIEW_MODE.PAGE,
        })}
      >
        <MiniAppGenerationStepsSection
          className={cn({
            'max-w-none': miniAppViewMode === MINI_APP_VIEW_MODE.SHEET,
          })}
        />
        <MainAppToolsSection
          className={cn({
            'max-w-none': miniAppViewMode === MINI_APP_VIEW_MODE.SHEET,
          })}
        />
        <MiniAppExploreRelatedAppsSection
          className={cn({
            'max-w-none': miniAppViewMode === MINI_APP_VIEW_MODE.SHEET,
          })}
        />
        {miniAppViewMode === MINI_APP_VIEW_MODE.PAGE && (
          <>
            <MiniAppZFoldSection />
            <MiniAppsTabsSection />
            <MiniAppSubscriptionSection />
            <MiniAppTestimonialsSection />
            <MiniAppFaqSection />
          </>
        )}
      </div>
      {miniAppViewMode === MINI_APP_VIEW_MODE.PAGE && <MiniAppFooterSection />}
    </div>
  );
};
