'use client';

import type { FC } from 'react';
import type { TestimonialsSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import Marquee from 'react-fast-marquee';

import { TestimonialsItem } from './testinmonials-item';

export const TestimonialsCarousel: FC<
  Pick<TestimonialsSection, 'testimonials'>
> = ({ testimonials: data }) => {
  return (
    <div className="relative w-full overflow-hidden tablet:w-[688px] laptop:w-[864px] desktop:w-[1184px]">
      <div className="flex gap-x-4 will-change-transform">
        <Marquee direction="left" speed={60} pauseOnHover>
          {data.map(({ id, name, title, testimonial, image }) => (
            <TestimonialsItem
              key={id}
              name={name}
              title={title}
              quote={testimonial}
              image={image.url}
            />
          ))}
        </Marquee>
      </div>
      <div className="absolute top-1/2 left-0 h-[376px] w-4 -translate-y-1/2 bg-linear-to-r from-white to-transparent tablet:w-[120px] laptop:w-[200px] desktop:w-[241px]" />
      <div className="absolute top-1/2 right-0 h-[376px] w-4 -translate-y-1/2 bg-linear-to-l from-white to-transparent tablet:w-[120px] laptop:w-[200px] desktop:w-[241px]" />
    </div>
  );
};
