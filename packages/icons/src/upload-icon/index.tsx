import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';

export const UploadIcon: FC<PropsWithClassName> = ({ className }) => {
  return (
    <svg
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 18 18"
      className={className}
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="currentStroke"
        d="M15 10.765v.847c0 1.186 0 1.779-.218 2.232a2.062 2.062 0 0 1-.874.925C13.48 15 12.92 15 11.8 15H6.2c-1.12 0-1.68 0-2.108-.23a2.062 2.062 0 0 1-.874-.926C3 13.39 3 12.798 3 11.612v-.847m9.333-4.236L9 3m0 0L5.667 6.53M9 3v8.47"
      />
    </svg>
  );
};
