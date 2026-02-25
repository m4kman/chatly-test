import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const BulletListIcon: FC<PropsWithClassName> = ({ className }) => {
  return (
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
        d="M6.22 3.723h7.11M6.22 8h7.11m-7.11 4.277h7.11M3.11 4.112c.245 0 .444-.174.444-.39 0-.214-.199-.388-.444-.388-.246 0-.445.174-.445.389 0 .215.199.389.445.389Zm0 4.278c.245 0 .444-.175.444-.39 0-.214-.199-.388-.444-.388-.246 0-.445.174-.445.389 0 .214.199.389.445.389Zm0 4.277c.245 0 .444-.174.444-.389 0-.214-.199-.389-.444-.389-.246 0-.445.175-.445.39 0 .214.199.388.445.388Z"
      />
    </svg>
  );
};
