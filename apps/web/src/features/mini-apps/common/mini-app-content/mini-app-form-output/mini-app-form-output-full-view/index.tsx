import type { FC } from 'react';

import { Dialog, DialogCloseButton, DialogContent } from '@repo/ui/dialog';
import { MessageResponse } from '@/components/message';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';

import { MiniAppFormOutputActionType } from '../mini-app-form-output.types';
import { MiniAppOutputActions } from '../mini-app-output-actions';

interface MiniAppFormOutputFullViewProps {
  generatedResponse: string;
  isFullViewOpen: boolean;
  setIsFullViewOpen: (open: boolean) => void;
}

export const MiniAppFormOutputFullView: FC<MiniAppFormOutputFullViewProps> = ({
  generatedResponse,
  isFullViewOpen,
  setIsFullViewOpen,
}) => {
  return (
    <Dialog open={isFullViewOpen} onOpenChange={setIsFullViewOpen}>
      <DialogContent className="flex size-fit flex-col items-center justify-center rounded-none border-none bg-transparent p-0">
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Dynamic Mini App Form Output Full View Modal"
          description="This modal displays the full view of the dynamic mini app form output."
        />
        <div className="relative flex h-dvh max-h-dvh w-screen flex-col gap-4 overflow-hidden bg-primary p-4 tablet:h-[calc(100dvh-48px)] tablet:max-h-[1000px] tablet:w-[calc(100dvw-48px)] tablet:max-w-[832px] tablet:rounded-2xl tablet:p-8">
          <div className="flex w-full shrink-0 items-center justify-end">
            <DialogCloseButton />
          </div>
          <div className="flex min-h-0 flex-1 flex-col items-start gap-4 overflow-hidden">
            <div
              className="scrollbar-minimal min-h-0 w-full flex-1 overflow-y-auto"
              dir="auto"
            >
              <MessageResponse className="text-body-md text-primary">
                {generatedResponse}
              </MessageResponse>
            </div>
            <hr className="w-full shrink-0 border-primary" />
            <div className="w-full shrink-0">
              <MiniAppOutputActions
                generatedResponse={generatedResponse}
                isLoading={false}
                onClickExpandContractButton={() => setIsFullViewOpen(false)}
                type={MiniAppFormOutputActionType.FULL_VIEW}
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
