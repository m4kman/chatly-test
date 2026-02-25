import type { Preset } from '@/types/strapi/cluster-pages/cluster-page-components';
import { cn } from '@repo/ui/cn';

import { PresetsWrapper } from '@/features/chat-presets/presets-wrapper';
import { SuggestionItemsList } from '@/features/chat-presets/suggestion-items-list';
import { ChatPromptBox } from '@/layouts/prompt-layout/chat-prompt-box';

import { ChatPresetList } from '../chat-presets-list';

interface HeroSectionHeaderProps {
  title: string;
  subtitle: string | undefined;
  presets: Preset[] | undefined;
}

export const HeroSectionHeader = ({
  ref,
  title,
  subtitle,
  presets,
}: HeroSectionHeaderProps & {
  ref?: React.RefObject<HTMLDivElement | null>;
}) => {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 px-4 py-8 tablet:gap-11 tablet:py-12 desktop:px-32">
      <div className="flex w-full flex-col items-center gap-2 tablet:w-[664px] tablet:gap-4 laptop:w-[768px]">
        <h1
          className={cn(
            'text-center text-heading-lg font-semibold text-primary tablet:text-heading-xl',
            { 'font-medium tablet:text-heading-lg': subtitle }
          )}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-center text-body-lg text-secondary">{subtitle}</p>
        )}
      </div>
      <div ref={ref} className="mx-auto flex w-full flex-col items-center">
        <div
          className="w-full px-4 tablet:w-[664px] laptop:w-[768px]"
          data-lenis-prevent
        >
          <ChatPromptBox isLandingPage />
        </div>
        {presets && (
          <div className="relative w-full tablet:w-[664px] laptop:w-[768px]">
            <SuggestionItemsList />
            <PresetsWrapper>
              <ChatPresetList presets={presets} />
            </PresetsWrapper>
          </div>
        )}
      </div>
    </div>
  );
};

HeroSectionHeader.displayName = 'HeroSectionHeader';
