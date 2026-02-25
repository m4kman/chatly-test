import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const MessageIcon: FC<PropsWithClassName> = ({ className }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    className={className}
  >
    <path
      d="M6.38 14.25h-.375c-3 0-4.5-.75-4.5-4.5V6c0-3 1.5-4.5 4.5-4.5h6c3 0 4.5 1.5 4.5 4.5v3.75c0 3-1.5 4.5-4.5 4.5h-.375a.76.76 0 0 0-.6.3l-1.125 1.5c-.495.66-1.305.66-1.8 0l-1.125-1.5a.848.848 0 0 0-.6-.3Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.245 6h7.5M5.245 9.75h4.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
