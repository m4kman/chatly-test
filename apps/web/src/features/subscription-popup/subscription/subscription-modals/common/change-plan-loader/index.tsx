import { Dialog, DialogContent, DialogTitle } from '@radix-ui/react-dialog';
import { DialogCloseButton, DialogFooter, DialogHeader } from '@repo/ui/dialog';
import { Skeleton } from '@repo/ui/skeleton';

export const ChangePlanLoader = () => {
  return (
    <Dialog>
      <DialogContent className="max-w-[460px]">
        <DialogHeader>
          <DialogTitle>Switch Plan</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <div className="p-4 tablet:p-6">
          <div className="mb-4 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-label-lg font-medium text-primary">
                Choose your timeframe
              </h3>
              <p className="text-body-sm text-secondary">
                Switching plan immediately transfers your remaining time and
                credits to the new one.
              </p>
            </div>
            <Skeleton className="h-[52px] w-full" />
          </div>
          <DialogFooter className="gap-0 px-0 pb-0">
            <Skeleton className="h-10 w-[102px] rounded-full" />
            <Skeleton className="h-10 w-[119px] rounded-full" />
          </DialogFooter>
        </div>
      </DialogContent>
      ;
    </Dialog>
  );
};
