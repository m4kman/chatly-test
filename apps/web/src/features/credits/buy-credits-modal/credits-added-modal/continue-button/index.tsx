import type { FC } from 'react';

import { ArrowRight } from '@repo/icons/arrow-right';
import { Button } from '@repo/ui/button';

interface ContinueButtonProps {
  onClick: () => void;
}

export const ContinueButton: FC<ContinueButtonProps> = ({ onClick }) => {
  return (
    <Button
      type="button"
      variant="none"
      onClick={onClick}
      className="relative flex h-14 w-full items-center justify-center gap-2.5 overflow-clip rounded-2xl bg-fill-brand text-label-xl font-medium text-white"
    >
      <span className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_24px_0px_#9989fe]" />
      <span className="absolute top-[15px] left-1/2 h-[179px] w-[446px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(153,137,254,0.45)_0%,transparent_70%)]" />
      <span className="relative z-10 flex items-center gap-2.5">
        Let&apos;s continue
        <ArrowRight className="size-5" />
      </span>
    </Button>
  );
};
