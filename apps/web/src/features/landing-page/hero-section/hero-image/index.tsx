import type { FC } from 'react';
import { clientEnv } from '@repo/env/client';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

interface HeroImageProps {
  heroImg: string;
}

export const HeroImage: FC<HeroImageProps> = ({ heroImg }) => {
  return (
    <div className="relative h-[210px] w-[300px] tablet:h-[443px] tablet:w-[626px] laptop:h-[489px] laptop:w-[703px] desktop:h-[598px] desktop:w-[1000px]">
      <Image
        src={getCDNUrl(heroImg)}
        alt={`${clientEnv.NEXT_PUBLIC_BRAND_NAME} Web`}
        className="rounded-2xl object-cover shadow-[0px_16px_44px_0px_rgba(0,0,0,0.12)]"
        fill
      />
    </div>
  );
};
