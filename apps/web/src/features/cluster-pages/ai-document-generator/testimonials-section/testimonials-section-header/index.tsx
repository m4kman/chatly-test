import type { FC } from 'react';

interface TestimonialsSectionHeaderProps {
  title: string;
  subtitle: string;
}

export const TestimonialsSectionHeader: FC<TestimonialsSectionHeaderProps> = ({
  title,
  subtitle,
}) => {
  return (
    <div className="mx-auto flex max-w-[1248px] flex-col items-center gap-3 text-center tablet:gap-5">
      <h2 className="text-heading-sm font-semibold tablet:text-heading-xl desktop-sm:text-display-xs">
        {title}
      </h2>
      <p className="text-body-xs text-secondary tablet:text-body-sm desktop-sm:text-heading-xs">
        {subtitle}
      </p>
    </div>
  );
};
