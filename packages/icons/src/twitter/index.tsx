import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const TwitterIcon: FC<PropsWithClassName> = ({ className }) => (
  <svg
    width="28"
    height="28"
    fill="none"
    viewBox="0 0 28 28"
    className={className}
  >
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M3.871 5.931c-.666-.983.038-2.311 1.225-2.311h4.738a2.24 2.24 0 0 1 1.853.982l12.555 18.512c.667.983-.037 2.311-1.225 2.311H18.28a2.239 2.239 0 0 1-1.853-.982L3.871 5.93Zm2.11-.362 12.059 17.78a.29.29 0 0 0 .24.127h3.853l-12.06-17.78a.29.29 0 0 0-.24-.127H5.98Z"
      clipRule="evenodd"
    />
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M12.63 15.632a.974.974 0 0 1 .087 1.375L5.206 25.54a.974.974 0 0 1-1.463-1.288l7.51-8.532a.974.974 0 0 1 1.376-.087ZM23.422 3.376a.974.974 0 0 1 .087 1.375l-7.063 8.024a.975.975 0 0 1-1.463-1.288l7.064-8.024a.975.975 0 0 1 1.375-.087Z"
      clipRule="evenodd"
    />
  </svg>
);
