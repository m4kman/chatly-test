import type { FC } from 'react';

interface InfoSectionProps {
  title: string;
  description: string;
}

export const InfoSection: FC<InfoSectionProps> = ({ title, description }) => {
  return (
    <div className="mx-auto flex w-full max-w-[1408px] flex-col items-center justify-center gap-[18px] px-4 py-20 text-center tablet:px-10 laptop:p-24 laptop:py-16 desktop-sm:p-32">
      <h2 className="text-heading-sm font-semibold text-primary tablet:text-heading-xl desktop-sm:text-display-xs">
        {title}
      </h2>
      <p className="text-center text-body-xs text-secondary tablet:text-body-sm laptop:text-body-lg">
        {description}
      </p>
    </div>
  );
};
