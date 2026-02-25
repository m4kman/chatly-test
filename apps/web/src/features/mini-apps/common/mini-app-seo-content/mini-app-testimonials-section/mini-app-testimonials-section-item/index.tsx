import type { FC } from 'react';
import { RatingStarIcon } from '@repo/icons/rating-star';

import Image from 'next/image';

interface MiniAppTestimonialsSectionItemProps {
  testimonial: string;
  name: string;
  image: string;
  company: string;
  companyLogo: string;
}

export const MiniAppTestimonialsSectionItem: FC<
  MiniAppTestimonialsSectionItemProps
> = ({ testimonial, name, image, company, companyLogo }) => {
  return (
    <div className="flex w-full flex-col items-start gap-4 rounded-xl border border-secondary bg-primary p-4 tablet:w-[calc(50%-20px)] desktop-sm:w-[calc(33.33%-20px)]">
      <div className="flex items-center gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <RatingStarIcon
            // eslint-disable-next-line react/no-array-index-key
            key={`rating-star-${index}`}
            className="size-6 text-[#f0b000]"
          />
        ))}
      </div>
      <p className="text-body-md text-secondary">{testimonial}</p>
      <div className="flex w-full items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="relative size-8 overflow-hidden rounded-full">
            <Image src={image} alt={name} fill className="object-cover" />
          </div>
          <span className="text-body-md font-semibold text-secondary">
            {name}
          </span>
        </div>
        {companyLogo && (
          <div className="relative size-6">
            <Image
              src={companyLogo}
              alt={company}
              fill
              className="object-contain"
            />
          </div>
        )}
      </div>
    </div>
  );
};
