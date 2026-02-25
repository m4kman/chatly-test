import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const GlobeIcon: FC<PropsWithClassName> = ({ className }) => (
  <svg
    width="20"
    height="20"
    fill="none"
    viewBox="0 0 20 20"
    className={className}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="currentStroke"
      d="M10 17.5a7.5 7.5 0 0 0 7.5-7.5M10 17.5A7.5 7.5 0 0 1 2.5 10m7.5 7.5a12.946 12.946 0 0 0 2.885-7.5A12.946 12.946 0 0 0 10 2.5m0 15A12.946 12.946 0 0 1 7.115 10 12.946 12.946 0 0 1 10 2.5m7.5 7.5A7.5 7.5 0 0 0 10 2.5m7.5 7.5h-15M10 2.5A7.5 7.5 0 0 0 2.5 10"
    />
  </svg>
);
