import type { FC } from 'react';

import { TestimonialProgress } from './testimonial-progress';

interface TestimonialFooterProps {
  activeIndex: number;
  nextIndices: number[];
  scrollProgress: number;
  company: string;
  name: string;
  title: string;
}

export const TestimonialFooter: FC<TestimonialFooterProps> = ({
  activeIndex,
  nextIndices,
  scrollProgress,
  company,
  name,
  title,
}) => {
  return (
    <div className="flex flex-col items-center gap-8 desktop-sm:flex-row desktop-sm:justify-between">
      <div className="grid grid-cols-2 items-stretch gap-6 tablet:gap-10">
        <span className="flex items-center border-l border-primary pl-6 text-body-xs font-medium text-primary desktop-sm:text-body-md">
          {company}
        </span>
        <span className="border-l border-primary pl-6 text-body-xs font-medium text-primary desktop-sm:text-body-md">
          {name} <br />
          {title}
        </span>
      </div>
      <TestimonialProgress
        activeIndex={activeIndex}
        nextIndices={nextIndices}
        scrollProgress={scrollProgress}
      />
    </div>
  );
};
