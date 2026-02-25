import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const DownloadIcon: FC<PropsWithClassName> = ({ className }) => (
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
      strokeWidth="1.8"
      d="M10 13.799V2.5M5 10l4.41 3.983c.326.245.854.245 1.179 0L14.999 10M3.334 17.5h13.333"
    />
  </svg>
);
