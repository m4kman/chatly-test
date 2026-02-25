import type { FC } from 'react';
import type { BrandsMarqueeSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import Image from 'next/image';

import Marquee from 'react-fast-marquee';

export const BrandsBanner: FC<BrandsMarqueeSection> = ({ logos }) => {
  return (
    <div className="relative mx-auto w-full max-w-[1406px] overflow-hidden py-7">
      <div className="absolute top-1/2 -left-2.5 z-10 h-[44px] w-[85px] -translate-y-1/2 bg-linear-to-r from-white from-40% to-transparent" />
      <div className="absolute top-1/2 -right-2.5 z-10 h-[44px] w-[85px] -translate-y-1/2 bg-linear-to-l from-white from-40% to-transparent" />
      <Marquee autoFill className="h-[44px] shrink-0">
        {logos?.map((logo) => (
          <Image
            key={logo.id}
            src={logo.url}
            width={logo.width}
            height={logo.height}
            alt={logo.alternativeText || logo.name}
            className="ml-7 h-auto max-h-7 w-auto object-contain"
          />
        ))}
      </Marquee>
    </div>
  );
};
