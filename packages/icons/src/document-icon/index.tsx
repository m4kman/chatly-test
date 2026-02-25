import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const DocumentIcon: FC<PropsWithClassName> = ({ className }) => (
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
      strokeMiterlimit="10"
      strokeWidth="currentStroke"
      d="M9.483 3.5v1.2c0 .66.533 1.2 1.185 1.2h1.185M5.631 8.6H8M5.631 11h4.74m2.964-6v6c0 1.8-.89 3-2.963 3H5.63c-2.074 0-2.963-1.2-2.963-3V5c0-1.8.889-3 2.963-3h4.74c2.075 0 2.964 1.2 2.964 3Z"
    />
  </svg>
);
