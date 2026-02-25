import type { ImageGenPresets } from '@repo/types/remote-config';
import type { FC } from 'react';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

import { ProBanner } from '@/components/pro-banner';

interface ImageGenPresetItemProps extends ImageGenPresets {
  handlePresetClick: (isPro: boolean, index: number) => void;
  index: number;
  shouldShowProTag: boolean;
}

export const ImageGenPresetItem: FC<ImageGenPresetItemProps> = ({
  label,
  image,
  index,
  isPro,
  handlePresetClick,
  shouldShowProTag,
}) => {
  return (
    <button
      type="button"
      key={label}
      className="group flex w-[104px] shrink-0 flex-col items-center justify-center gap-4 rounded-xl bg-surface py-4 text-primary transition-all duration-150 hover:z-100 hover:scale-110"
      onClick={() => handlePresetClick(isPro, index)}
    >
      <div className="relative size-[48px]">
        <Image
          src={getCDNUrl(image)}
          width={48}
          height={48}
          alt={`Category ${label}`}
          className="size-[48px] rounded-lg object-cover group-hover:rotate-[-8deg] group-hover:transition-all group-hover:duration-150"
        />
        {shouldShowProTag && (
          <ProBanner className="absolute -top-[10px] -right-[15px] border border-secondary group-hover:rotate-16 group-hover:transition-all group-hover:duration-150" />
        )}
      </div>
      <span className="text-label-md whitespace-nowrap">{label}</span>
    </button>
  );
};
