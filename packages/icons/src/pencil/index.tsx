import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const PencilIcon: FC<PropsWithClassName> = ({ className }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    className={className}
  >
    <g clipPath="url(#clip0_4718_84534)">
      <path
        d="m11.25 3.75 3 3m-1.5-4.5a2.135 2.135 0 0 1 1.548-.755 2.151 2.151 0 0 1 1.605.625 2.12 2.12 0 0 1 .618 1.598 2.112 2.112 0 0 1-.771 1.532L5.625 15.375 1.5 16.5l1.125-4.125L12.75 2.25Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_4718_84534">
        <path fill="currentColor" d="M0 0h18v18H0z" />
      </clipPath>
    </defs>
  </svg>
);
