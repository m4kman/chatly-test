import type { FC } from 'react';
import type { Image as ImageType } from '@/types/strapi/cluster-pages/utility-types';

import Image from 'next/image';

interface CapabilityItemProps {
  title: string;
  description: string;
  image: ImageType;
}

export const CapabilityItem: FC<CapabilityItemProps> = ({
  title,
  description,
  image,
}) => {
  return (
    <div className="flex w-full max-w-[486px] flex-col items-center justify-center gap-5 rounded-2xl border border-primary px-5 py-6 shadow-sm laptop:max-w-[352px]">
      <div className="relative h-[250px] w-full overflow-hidden rounded-xl">
        <Image
          src={image.url}
          alt={title}
          fill
          className="object-cover object-center"
        />
      </div>
      <div className="flex flex-col items-center gap-4 text-center">
        <h3 className="text-body-lg font-medium text-primary">{title}</h3>
        <p className="text-body-sm text-secondary">{description}</p>
      </div>
    </div>
  );
};
