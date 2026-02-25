'use client';

import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@repo/ui/breadcrumb';
import Image from 'next/image';
import { LinkButton } from '@/components/link-button';
import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';
import { useIsTablet } from '@/hooks/media-query';

import { MINI_APPS_SEARCH_PARAM_KEYS } from '../../mini-apps-home/mini-apps-home-body/mini-apps-home-body.constants';

interface MiniAppBreadcrumbProps {
  handleClose?: (open: boolean) => void;
}

export const MiniAppBreadcrumb: FC<MiniAppBreadcrumbProps> = ({
  handleClose,
}) => {
  const { category, appIcon, appName } = useMiniAppContext();
  const isTablet = useIsTablet();

  return (
    <Breadcrumb>
      <BreadcrumbList className="gap-y-1.5">
        <BreadcrumbItem onClick={() => handleClose?.(false)}>
          <LinkButton
            href="/apps"
            variant="primary"
            size={isTablet ? 'sm' : 'xs'}
          >
            Apps
          </LinkButton>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="mx-2 tablet:mx-3">
          <div className="h-4 w-px rotate-22 rounded-full bg-fill-inverse-disabled" />
        </BreadcrumbSeparator>
        <BreadcrumbItem onClick={() => handleClose?.(false)}>
          <LinkButton
            href={`${ABSOLUTE_ROUTES.MINI_APPS}?${MINI_APPS_SEARCH_PARAM_KEYS.MINI_APP_CATEGORY_ID}=${category.id}`}
            variant="primary"
            size={isTablet ? 'sm' : 'xs'}
          >
            {category.label}
          </LinkButton>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="mx-2 tablet:mx-3">
          <div className="h-4 w-px rotate-22 rounded-full bg-fill-inverse-disabled" />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <LinkButton
            variant="primary"
            size={isTablet ? 'sm' : 'xs'}
            className="pointer-events-none"
            startSlot={
              <div className="size-4 rounded-full bg-[linear-gradient(135deg,#6CD8F7_0%,#B1B7FF_49.83%,#E9CFB8_100%)] p-0.5">
                <Image
                  src={appIcon.url}
                  alt={appName}
                  height={16}
                  width={16}
                  className="object-contain"
                />
              </div>
            }
          >
            {appName}
          </LinkButton>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
};
