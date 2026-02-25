import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';

export const SendIcon: FC<PropsWithClassName> = ({ className }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    className={className}
  >
    <path
      d="M14.667 1.333 7.333 8.667M14.667 1.333l-4.334 13-2.666-6-6-2.666 13-4.334Z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
