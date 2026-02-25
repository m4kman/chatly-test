import type { FC } from 'react';

interface TestimonialProgressProps {
  activeIndex: number;
  nextIndices: number[];
  scrollProgress: number;
}

export const TestimonialProgress: FC<TestimonialProgressProps> = ({
  activeIndex,
  nextIndices,
  scrollProgress,
}) => {
  return (
    <div className="flex max-w-[280px] items-center justify-center gap-3">
      <span className="text-body-md text-primary">{activeIndex}</span>
      <div className="relative h-[3px] w-full min-w-[200px] rounded-full bg-fill-tertiary-active">
        <div
          className="absolute top-1/2 left-0 h-full -translate-y-1/2 rounded-full bg-fill-inverse"
          style={{ width: `${scrollProgress}%` }}
        />
        <div
          className="absolute top-1/2 size-4 -translate-y-1/2 rounded-[3px] border-[3px] border-inverse-hover bg-primary"
          style={{
            left: `calc(${scrollProgress}% - ${scrollProgress * 0.16}px)`,
          }}
        />
      </div>
      <div className="flex gap-2">
        {nextIndices.map((index) => (
          <span
            key={index}
            className="text-body-sm text-tertiary tablet:text-body-md tablet:font-medium"
          >
            {index}
          </span>
        ))}
      </div>
    </div>
  );
};
