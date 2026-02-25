'use client';

import type { FC } from 'react';
import type { FooterSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { Button } from '@repo/ui/button';
import { getCDNUrl } from '@repo/utils/cdn';

import Link from 'next/link';
import { setAnalyticsTermInSessionStorage } from '@/utils/analytic-events/cta';

interface AnimatedFooterProps extends FooterSection {
  footerBgVideo: string;
}

export const AnimatedFooter: FC<AnimatedFooterProps> = ({
  footerBgVideo,
  buttonText,
  video,
}) => {
  return (
    <div className="relative flex h-[319px] w-full items-center justify-center overflow-hidden tablet:h-[499px] laptop:h-[569px] desktop:h-[800px]">
      <div className="dark absolute top-0 left-0 h-[86px] w-full shrink-0 translate-y-[-66px] bg-primary blur-[20px] tablet:translate-y-[-61px] laptop:h-[98px] laptop:translate-y-[-52px] desktop:h-[138px] desktop:translate-y-[-86px]" />
      <div className="dark absolute bottom-0 left-0 h-[86px] w-full shrink-0 translate-y-[-66px] bg-primary blur-[20px] tablet:translate-y-[61px] laptop:h-[98px] laptop:translate-y-[52px] desktop:h-[138px] desktop:translate-y-[86px]" />
      <video
        autoPlay
        muted
        loop
        playsInline
        src={getCDNUrl(footerBgVideo)}
        className="absolute top-0 left-0 -z-1 size-full object-cover"
      />
      <div className="relative h-[204px] w-[375px] tablet:h-[384px] tablet:w-[704px] laptop:h-[436px] laptop:w-[800px] desktop:h-[628px] desktop:w-[1148px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          src={video.url}
          className="size-full object-cover"
        />
        <Link
          href={ABSOLUTE_ROUTES.ROOT}
          prefetch
          className="absolute top-[115px] left-[calc(50%+5px)] -translate-x-1/2 tablet:top-[216px] tablet:left-[calc(50%+15px)] laptop:top-[245px] desktop:top-[352px] desktop:left-[calc(50%+22px)]"
        >
          <Button
            variant="primary"
            className="mb-4 rounded-xl px-3 py-2 text-body-sm tablet:px-9 tablet:py-2.5 tablet:text-body-lg"
            onClick={() => {
              setAnalyticsTermInSessionStorage(
                ANALYTICS_SESSION_STORAGE_KEYS.SIGN_UP_CTA,
                buttonText
              );
            }}
          >
            {buttonText}
          </Button>
        </Link>
      </div>
    </div>
  );
};
