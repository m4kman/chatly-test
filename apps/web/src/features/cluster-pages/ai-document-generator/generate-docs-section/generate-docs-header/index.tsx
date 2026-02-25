import type { FC } from 'react';

interface GenerateDocsHeaderProps {
  title: string;
  subtitle: string;
}

export const GenerateDocsHeader: FC<GenerateDocsHeaderProps> = ({
  title,
  subtitle,
}) => {
  return (
    <div className="flex flex-col items-start gap-6 tablet:gap-8 desktop-sm:sticky desktop-sm:top-24 desktop-sm:self-start">
      <div className="flex w-full flex-col gap-3 tablet:gap-5 desktop-sm:w-[565px]">
        <h2 className="text-heading-sm font-semibold tablet:text-heading-xl desktop-sm:text-display-xs">
          {title}
        </h2>
        <p className="text-body-xs text-secondary tablet:text-body-sm desktop-sm:text-heading-xs">
          {subtitle}
        </p>
      </div>
    </div>
  );
};
