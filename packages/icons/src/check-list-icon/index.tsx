import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const CheckListIcon: FC<PropsWithClassName> = ({ className }) => {
  return (
    <svg
      width="16"
      height="16"
      fill="none"
      viewBox="0 0 16 16"
      className={className}
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="currentStroke"
        d="M6.078 2 3.16 4.77 1.957 3.661m4.121 2.953L3.16 9.385 1.957 8.277m4.121 2.954L3.16 14l-1.202-1.108m6.182-9.046h5.151M8.14 8h5.151M8.14 12.154h5.151"
      />
    </svg>
  );
};
