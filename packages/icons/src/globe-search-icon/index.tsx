import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const GlobeSearchIcon: FC<PropsWithClassName> = ({ className }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    className={className}
  >
    <path
      d="M16.5 9c0-4.14-3.36-7.5-7.5-7.5-4.14 0-7.5 3.36-7.5 7.5 0 4.14 3.36 7.5 7.5 7.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6 2.25h.75a21.318 21.318 0 0 0 0 13.5H6M11.25 2.25A21.416 21.416 0 0 1 12.345 9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2.25 12v-.75c2.19.727 4.47 1.095 6.75 1.095M2.25 6.75a21.318 21.318 0 0 1 13.5 0M13.65 16.05a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8ZM16.5 16.5l-.75-.75"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
