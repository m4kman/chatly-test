import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const ToolsIcon: FC<PropsWithClassName> = ({ className }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    className={className}
  >
    <path
      d="M4.538 7.077a2.538 2.538 0 1 0 0-5.077 2.538 2.538 0 0 0 0 5.077ZM11.461 7.077a2.538 2.538 0 1 0 0-5.077 2.538 2.538 0 0 0 0 5.077ZM4.538 14a2.538 2.538 0 1 0 0-5.077 2.538 2.538 0 0 0 0 5.077ZM11.461 14a2.538 2.538 0 1 0 0-5.077 2.538 2.538 0 0 0 0 5.077Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
