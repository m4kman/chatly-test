import type { FC } from 'react';

import { cn } from '@repo/ui/cn';
import { ScrollArea, ScrollBar } from '@repo/ui/scroll-area';
import { MessageResponse } from '@/components/message';

import { MiniAppFormOutputFullView } from './mini-app-form-output-full-view';
import { MiniAppFormOutputSkeleton } from './mini-app-form-output-skeleton';
import { MiniAppFormOutputActionType } from './mini-app-form-output.types';
import { MiniAppNoOutputPlaceholder } from './mini-app-no-output-placeholder';
import { MiniAppOutputActions } from './mini-app-output-actions';
import { useMiniAppFormOutput } from './use-mini-app-form-output';

export const MiniAppFormOutput: FC = () => {
  const {
    isFullViewOpen,
    setIsFullViewOpen,
    outputSectionLabel,
    generatedResponse,
    isLoading,
    isResponseGenerated,
  } = useMiniAppFormOutput();

  return (
    <div
      className={cn(
        'hidden h-full max-h-[50vh] min-h-0 flex-col items-start gap-1.5 overflow-hidden desktop-sm:flex desktop-sm:max-h-full',
        {
          'flex flex-1': isResponseGenerated,
        }
      )}
    >
      <label
        htmlFor="output-container"
        className="shrink-0 text-label-md text-secondary"
      >
        {outputSectionLabel}
      </label>
      <div
        id="output-container"
        className="flex min-h-0 w-full flex-1 flex-col gap-4 overflow-hidden rounded-2xl border border-secondary bg-fill-variant p-6 drop-shadow-md"
      >
        {!generatedResponse && !isLoading && <MiniAppNoOutputPlaceholder />}

        {isLoading && <MiniAppFormOutputSkeleton />}

        {!isLoading && generatedResponse && (
          <>
            <ScrollArea
              className="min-h-0 w-full flex-1 overflow-y-auto"
              scrollHideDelay={0}
              type="hover"
            >
              <div className="size-full min-h-0" dir="auto">
                <MessageResponse className="text-body-md text-primary">
                  {generatedResponse}
                </MessageResponse>
              </div>
              <ScrollBar className="w-px" orientation="vertical" />
            </ScrollArea>
            <hr className="w-full border-primary" />
            <MiniAppOutputActions
              generatedResponse={generatedResponse}
              isLoading={isLoading}
              type={MiniAppFormOutputActionType.DEFAULT_VIEW}
              onClickExpandContractButton={() => setIsFullViewOpen(true)}
            />
          </>
        )}
      </div>
      {isFullViewOpen && (
        <MiniAppFormOutputFullView
          generatedResponse={generatedResponse}
          isFullViewOpen={isFullViewOpen}
          setIsFullViewOpen={setIsFullViewOpen}
        />
      )}
    </div>
  );
};
