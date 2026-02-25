import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';

export const TextLinesIcon: FC<PropsWithClassName> = ({ className }) => (
  <svg
    width="38"
    height="38"
    fill="none"
    viewBox="0 0 38 38"
    className={className}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="currentStroke"
      d="M4.75 7.917h28.5M4.75 19h28.5M4.75 30.084h16.442"
    />
  </svg>
);
