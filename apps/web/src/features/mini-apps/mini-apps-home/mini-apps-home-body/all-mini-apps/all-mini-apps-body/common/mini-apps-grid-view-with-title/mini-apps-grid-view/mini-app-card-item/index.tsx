import type { FC } from 'react';
import type { MiniAppCoreInfo } from '@/types/strapi/mini-apps';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SESSION_STORAGE_KEYS } from '@repo/constants/session-storage';

import { ChevronRightIcon } from '@repo/icons/chevron-right';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

interface MiniAppCardItemProps extends MiniAppCoreInfo {
  replace?: boolean;
}

export const MiniAppCardItem: FC<MiniAppCardItemProps> = ({
  slug,
  appName,
  appDescription,
  appIcon,
  replace = false,
}) => {
  const searchParams = useSearchParams();
  return (
    <Link
      href={`${ABSOLUTE_ROUTES.MINI_APPS}/${slug}${searchParams.size ? `?${searchParams}` : ''}`}
      className="flex items-center justify-between gap-4 rounded-2xl p-3.5 transition-colors duration-300 hover:bg-surface"
      onClick={() => {
        sessionStorage.setItem(
          SESSION_STORAGE_KEYS.MINI_APP_SHEET_OPENED_FROM_LIST,
          '1'
        );
      }}
      prefetch
      replace={replace}
      scroll={false}
    >
      <div className="flex items-center gap-2.5">
        <div className="relative size-9 shrink-0 rounded-full bg-[linear-gradient(135deg,#6CD8F7_0%,#B1B7FF_49.83%,#E9CFB8_100%)] p-2">
          <div className="absolute inset-0 rounded-full bg-white/20" />
          <div className="relative size-full">
            <Image
              src={appIcon.url}
              alt={appName}
              fill
              className="object-contain"
            />
          </div>
        </div>
        <div>
          <h3 className="text-body-sm font-medium text-primary">{appName}</h3>
          <p className="line-clamp-1 text-body-sm text-secondary">
            {appDescription}
          </p>
        </div>
      </div>
      <ChevronRightIcon className="size-4 shrink-0 text-tertiary" />
    </Link>
  );
};
