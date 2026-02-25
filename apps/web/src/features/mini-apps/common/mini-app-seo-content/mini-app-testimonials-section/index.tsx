import type { FC } from 'react';

import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';

import { MiniAppTestimonialsSectionItem } from './mini-app-testimonials-section-item';

export const MiniAppTestimonialsSection: FC = () => {
  const { appTestimonialsSection } = useMiniAppContext();

  if (!appTestimonialsSection) return null;

  const { title, subtitle, testimonials } = appTestimonialsSection;

  return (
    <div className="mx-auto flex max-w-[1168px] flex-col items-center justify-center gap-8 py-10 tablet:gap-16">
      <div className="flex flex-col items-center gap-3 text-center desktop:gap-4">
        <h2 className="text-heading-sm font-semibold text-primary tablet:text-heading-lg desktop-sm:text-heading-xl">
          {title}
        </h2>
        <p className="text-body-xs text-secondary tablet:text-body-md laptop:text-heading-xs">
          {subtitle}
        </p>
      </div>
      <div className="flex w-full flex-wrap justify-center gap-5">
        {testimonials.map((testimonial) => (
          <MiniAppTestimonialsSectionItem
            key={testimonial.id}
            testimonial={testimonial.testimonial}
            name={testimonial.name}
            image={testimonial.image.url}
            company={testimonial.company ?? ''}
            companyLogo={testimonial.companyLogo?.url ?? ''}
          />
        ))}
      </div>
    </div>
  );
};
