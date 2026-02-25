import type { FC } from 'react';

interface SubscriptionSectionHeaderProps {
  title: string;
  subtitle: string;
}

export const SubscriptionSectionHeader: FC<SubscriptionSectionHeaderProps> = ({
  title,
  subtitle,
}) => {
  return (
    <div className="mx-auto flex max-w-[1408px] flex-col items-center justify-center gap-3 text-center desktop-sm:gap-4">
      <h2 className="text-heading-sm font-semibold text-primary tablet:text-heading-lg desktop-sm:text-display-xs">
        {title}
      </h2>
      <p className="text-label-sm text-secondary tablet:text-body-md desktop-sm:text-heading-xs">
        {subtitle}
      </p>
    </div>
  );
};
