import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { getCDNUrl } from '@repo/utils/cdn';

import Image from 'next/image';
import Link from 'next/link';
import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';
import { DynamicHeightButton } from '@/features/cluster-pages/common/dynamic-height-button';

export const MiniAppFooterSection: FC = () => {
  const { appFooterSection } = useMiniAppContext();

  if (!appFooterSection) return null;

  return (
    <div
      className="light h-full w-full bg-cover bg-center px-4 py-20 tablet:px-6 xl:px-[248px]"
      style={{
        backgroundImage: `url(${getCDNUrl('images/ai-tools/footer-banner.png')})`,
      }}
    >
      <div className="mx-auto flex w-full max-w-[1168px] flex-col items-center justify-between gap-40 desktop-sm:flex-row desktop-sm:gap-20">
        <div className="flex max-w-[512px] flex-col items-center gap-8 desktop-sm:items-start">
          <h2 className="text-center text-heading-xl font-semibold text-primary tablet:text-display-sm laptop:text-start">
            {appFooterSection?.title}
          </h2>
          <DynamicHeightButton
            normalSize="xl"
            mobileScreenSize="lg"
            shape="rect"
            variant="primary"
          >
            <Link
              href={appFooterSection?.buttonUrl ?? ABSOLUTE_ROUTES.ROOT}
              prefetch
            >
              {appFooterSection?.buttonText}
            </Link>
          </DynamicHeightButton>
        </div>
        <div className="relative aspect-474/380 size-full shrink-0 laptop:max-w-[480px] desktop-sm:max-w-[600px]">
          <Image
            src={appFooterSection?.image?.url ?? ''}
            alt={appFooterSection?.image?.alternativeText ?? 'footer-image'}
            fill
            className="size-full rounded-xl object-contain"
            sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 480px"
            priority
          />
        </div>
      </div>
    </div>
  );
};
