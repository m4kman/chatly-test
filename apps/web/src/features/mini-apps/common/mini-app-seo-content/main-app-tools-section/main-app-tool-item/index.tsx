import type { FC } from 'react';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

import Link from 'next/link';

interface MainAppToolItemProps {
  featureName: string;
  featureUrl: string;
  featureImage: string;
  featureIcon: string;
}

export const MainAppToolItem: FC<MainAppToolItemProps> = ({
  featureUrl,
  featureName,
  featureImage,
  featureIcon,
}) => {
  return (
    <Link
      href={featureUrl ?? ''}
      className="relative flex h-[164px] flex-col overflow-hidden rounded-xl border border-primary bg-fill-variant transition-all duration-300 hover:bg-fill-variant-hover tablet:h-[168px] tablet:w-full desktop-sm:h-[130px] desktop-sm:flex-row"
    >
      <div className="flex flex-col items-start justify-between gap-2 p-4">
        <div
          className="text-primary [&>svg]:h-[18px] [&>svg]:w-[18px] [&>svg]:stroke-[1.5]"
          // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
          dangerouslySetInnerHTML={{ __html: featureIcon }}
        />
        <span className="text-body-sm text-primary">{featureName}</span>
      </div>
      <div className="absolute right-0 bottom-0">
        <div className="relative aspect-square w-[100px] overflow-hidden desktop-sm:w-[130px]">
          <Image
            src={getCDNUrl(featureImage)}
            alt={featureName}
            fill
            className="object-contain"
          />
        </div>
      </div>
    </Link>
  );
};
