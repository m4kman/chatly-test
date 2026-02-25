import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const LockIcon: FC<PropsWithClassName> = ({ className }) => (
  <svg
    width="14"
    height="15"
    fill="none"
    viewBox="0 0 14 15"
    className={className}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="currentStroke"
      d="M10.004 5.613v-1.57C9.98 2.2 8.406.727 6.488.75 4.61.773 3.091 2.225 3.06 4.028v1.585m4.754 4.296c0 .68-.574 1.232-1.284 1.232-.708 0-1.283-.552-1.283-1.232 0-.68.575-1.233 1.283-1.233.71 0 1.284.552 1.284 1.233ZM4.426 14.25h4.209c1.245 0 1.868 0 2.348-.222.48-.22.867-.592 1.097-1.053.231-.461.231-1.059.231-2.254V9.123c0-1.195 0-1.793-.231-2.254a2.297 2.297 0 0 0-1.097-1.053c-.48-.222-1.103-.222-2.348-.222H4.426c-1.245 0-1.868 0-2.348.222-.48.22-.867.592-1.097 1.053C.75 7.33.75 7.928.75 9.123v1.598c0 1.195 0 1.793.231 2.254.23.46.617.832 1.097 1.053.48.222 1.103.222 2.348.222Z"
    />
  </svg>
);
