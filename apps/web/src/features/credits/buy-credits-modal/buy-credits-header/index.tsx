import type { FC } from 'react';

export const BuyCreditsHeader: FC = () => {
  return (
    <div className="flex w-full flex-col items-center gap-1.5">
      <h2 className="text-heading-lg font-semibold text-primary">
        Buy Credits
      </h2>
      <p className="text-body-sm text-tertiary">
        Instantly add credits. Keep creating without interruption.
      </p>
    </div>
  );
};
