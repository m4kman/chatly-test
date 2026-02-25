import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const ConnectorsIcon: FC<PropsWithClassName> = ({ className }) => (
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
      d="M4.122 11.394a1.455 1.455 0 1 1 0 2.909 1.455 1.455 0 0 1 0-2.91Zm0 0V4.606c0 2.91 3.393 4.364 6.302 4.364m0 0a1.455 1.455 0 1 1 2.91 0 1.455 1.455 0 0 1-2.91 0ZM4.122 4.606a1.455 1.455 0 1 0 0-2.909 1.455 1.455 0 0 0 0 2.91Z"
    />
  </svg>
);
