import type { FC } from 'react';
import type { Image as ImageType } from '@/types/strapi/cluster-pages/utility-types';

import Image from 'next/image';

interface TestimonialItemProps {
  name: string;
  testimonial: string;
  image: ImageType;
}

export const TestimonialItem: FC<TestimonialItemProps> = ({
  name,
  testimonial,
  image,
}) => {
  return (
    <div className="flex min-w-0 items-center gap-3 tablet:gap-5">
      <div className="relative h-[60px] w-[45px] shrink-0 rotate-[8deg] overflow-hidden rounded-md border border-primary tablet:h-[105px] tablet:w-20">
        <Image src={image.url} alt={name} fill className="object-cover" />
      </div>
      <p className="min-w-0 flex-1 text-label-sm text-secondary tablet:text-body-md tablet:font-medium desktop-sm:text-heading-sm">
        {testimonial}
      </p>
    </div>
  );
};
