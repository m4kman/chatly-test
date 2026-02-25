import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const EditIcon: FC<PropsWithClassName> = ({ className }) => (
  <svg
    width="19"
    height="18"
    fill="none"
    viewBox="0 0 19 18"
    className={className}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M9.182 2.278h-2.68c-2.204 0-3.585 1.557-3.585 3.762v5.948c0 2.205 1.375 3.762 3.585 3.762h6.324c2.211 0 3.587-1.557 3.587-3.762V9.106m-4.599-5.531 3.273 3.266M7.272 8.095l5.356-5.346a1.712 1.712 0 0 1 2.416 0l.872.87a1.703 1.703 0 0 1 0 2.412l-5.381 5.372a1.557 1.557 0 0 1-1.1.455H6.75l.067-2.704c.01-.398.173-.777.455-1.059Z"
    />
  </svg>
);
