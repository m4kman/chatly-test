import type { FC } from 'react';
import { Button } from '@repo/ui/button';
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@repo/ui/dialog';

interface ChangePlanErrorProps {
  tryAgainHandler: () => void;
  isLoading?: boolean;
  closeHandler: () => void;
}

export const ChangePlanError: FC<ChangePlanErrorProps> = ({
  tryAgainHandler,
  isLoading = false,
  closeHandler,
}) => {
  return (
    <DialogContent className="w-full max-w-[460px]">
      <DialogHeader>
        <DialogTitle>Switch Plan</DialogTitle>
      </DialogHeader>
      <div className="p-4 tablet:p-6">
        <div className="mb-4 flex flex-col gap-2">
          <p className="text-body-md font-medium text-primary">Error</p>
          <p className="text-body-sm text-secondary">
            Your subscription plan could not be updated at the moment. Please
            try again.
          </p>
        </div>
        <DialogFooter className="gap-0 px-0 pb-0">
          <Button variant="outline" onClick={closeHandler} className="w-[69px]">
            Cancel
          </Button>
          <Button
            className="w-fit"
            onClick={tryAgainHandler}
            disabled={isLoading}
          >
            Try Again
          </Button>
        </DialogFooter>
      </div>
    </DialogContent>
  );
};
