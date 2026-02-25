import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const TableIcon: FC<PropsWithClassName> = ({ className }) => {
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
        d="M2.667 5.78h10.666m-.889-3.112H3.555a.889.889 0 0 0-.889.889v8.889c0 .49.398.889.89.889h8.888c.491 0 .89-.398.89-.89V3.558a.889.889 0 0 0-.89-.889Z"
      />
    </svg>
  );
};
