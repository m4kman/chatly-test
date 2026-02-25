import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const SettingsIcon: FC<PropsWithClassName> = ({ className }) => (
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
      d="M7.744 3.238c.32-1.317 2.193-1.317 2.512 0a1.293 1.293 0 0 0 1.93.8c1.157-.706 2.482.619 1.777 1.777a1.293 1.293 0 0 0 .8 1.929c1.316.32 1.316 2.193 0 2.512a1.293 1.293 0 0 0-.8 1.93c.705 1.157-.62 2.482-1.778 1.777a1.293 1.293 0 0 0-1.929.8c-.32 1.316-2.193 1.316-2.512 0a1.293 1.293 0 0 0-1.93-.8c-1.157.705-2.482-.62-1.777-1.778a1.293 1.293 0 0 0-.8-1.929c-1.316-.32-1.316-2.193 0-2.512a1.293 1.293 0 0 0 .8-1.93c-.705-1.157.62-2.482 1.778-1.777.75.455 1.722.052 1.929-.8Z"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.75 9a2.25 2.25 0 1 0 4.5 0 2.25 2.25 0 0 0-4.5 0Z"
    />
  </svg>
);
