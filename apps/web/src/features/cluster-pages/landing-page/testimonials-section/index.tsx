import type { FC } from 'react';
import type { TestimonialsSectionVariantProps } from './testimonials-section.utils';

import type { TestimonialsSection as TestimonialsSectionType } from '@/types/strapi/cluster-pages/cluster-page-components';

import { cn } from '@repo/ui/cn';
import { TestimonialsCarousel } from './testimonials-carousel';
import {
  headerContainerVariants,
  mainContainerVariants,
  subtitleVariants,
  titleVariants,
} from './testimonials-section.utils';

interface TestimonialsSectionProps extends TestimonialsSectionType {
  variant?: TestimonialsSectionVariantProps['variant'];
}

export const TestimonialsSection: FC<TestimonialsSectionProps> = ({
  testimonials,
  subtitle,
  title,
  variant = 'default',
}) => {
  return (
    <div
      className={cn(
        mainContainerVariants({
          variant,
        })
      )}
    >
      <div className={cn(headerContainerVariants({ variant }))}>
        <h2 className={cn(titleVariants({ variant }))}>{title}</h2>
        <p className={cn(subtitleVariants({ variant }))}>{subtitle}</p>
      </div>
      <TestimonialsCarousel testimonials={testimonials} />
    </div>
  );
};
