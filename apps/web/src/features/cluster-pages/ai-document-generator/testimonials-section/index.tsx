import type { FC } from 'react';

import type { TestimonialsSection as TestimonialsSectionProps } from '@/types/strapi/cluster-pages/cluster-page-components';

import { TestimonialsCarousel } from './testimonials-carousel';
import { TestimonialsSectionHeader } from './testimonials-section-header';

export const TestimonialsSection: FC<TestimonialsSectionProps> = ({
  title,
  subtitle,
  testimonials,
}) => {
  return (
    <div className="overflow-hidden px-4 py-8 tablet:px-8 tablet:py-12 desktop-sm:p-24 xl:px-32">
      <div className="mx-auto flex max-w-[1664px] flex-col items-center justify-center gap-8 tablet:gap-12 desktop-sm:gap-20">
        <TestimonialsSectionHeader title={title} subtitle={subtitle} />
        <TestimonialsCarousel testimonials={testimonials} />
      </div>
    </div>
  );
};
