'use client';

import type { FC } from 'react';

import type { TestimonialsSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { TestimonialFooter } from './testimonial-footer';
import { TestimonialItem } from './testimonial-item';
import { useTestimonialsCarousel } from './use-testimonials-carousel';

interface TestimonialsCarouselProps {
  testimonials: TestimonialsSection['testimonials'];
}

export const TestimonialsCarousel: FC<TestimonialsCarouselProps> = ({
  testimonials,
}) => {
  const { sectionRef, activeIndex, nextIndices, scrollProgress } =
    useTestimonialsCarousel(testimonials.length);

  return (
    <div
      ref={sectionRef}
      className="flex w-full max-w-[1250px] flex-col gap-4 py-4 tablet:gap-12 tablet:py-6 desktop-sm:gap-16"
    >
      <TestimonialItem
        name={testimonials[activeIndex - 1]?.name ?? ''}
        testimonial={testimonials[activeIndex - 1]?.testimonial ?? ''}
        image={testimonials[activeIndex - 1]?.image ?? ''}
      />
      <TestimonialFooter
        activeIndex={activeIndex}
        nextIndices={nextIndices}
        scrollProgress={scrollProgress}
        company={testimonials[activeIndex - 1]?.company ?? ''}
        name={testimonials[activeIndex - 1]?.name ?? ''}
        title={testimonials[activeIndex - 1]?.title ?? ''}
      />
    </div>
  );
};
