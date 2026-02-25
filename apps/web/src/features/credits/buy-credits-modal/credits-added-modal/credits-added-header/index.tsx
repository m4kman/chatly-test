import type { FC } from 'react';

import { ConfettiIcon } from '@repo/icons/confetti-icon';

interface CreditsAddedHeaderProps {
  creditsAdded: string;
}

export const CreditsAddedHeader: FC<CreditsAddedHeaderProps> = ({
  creditsAdded,
}) => {
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="relative flex size-[52px] items-center justify-center overflow-hidden rounded-full">
        <div className="absolute z-[-1] size-[60px] rounded-full blur-lg [background:conic-gradient(from_90deg_at_50%_50%,#336DFF_0deg,#409BFF_65.77deg,#4DCAFF_131.54deg,#75BAFF_244.04deg,#5493FF_302.02deg,#336DFF_360deg)]" />
        <ConfettiIcon className="size-8 text-white" />
      </div>

      <div className="flex w-full flex-col items-center gap-1 text-center">
        <h2 className="text-heading-md text-primary">
          {creditsAdded} credits have been added!
        </h2>
        <p className="text-body-sm text-secondary">Thank you for purchasing!</p>
      </div>
    </div>
  );
};
