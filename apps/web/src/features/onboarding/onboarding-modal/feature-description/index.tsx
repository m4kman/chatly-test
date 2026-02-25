import type { FC } from 'react';

interface FeatureDescriptionProps {
  heading: string;
  description: string;
  currentItem: number;
  totalItems: number;
}

export const FeatureDescription: FC<FeatureDescriptionProps> = ({
  heading,
  description,
  currentItem,
  totalItems,
}) => {
  return (
    <div className="flex w-full flex-col gap-3 bg-primary text-primary">
      <p className="flex w-fit items-center justify-start rounded-[10px] bg-fill-brand-secondary px-2 py-1.5 text-label-md text-brand">
        <span className="mr-1 text-label-xs">🎉</span> New (
        {totalItems > 1 && `${currentItem}/${totalItems}`})
      </p>
      <div className="flex w-full flex-col justify-start gap-1 desktop-sm:gap-2">
        <p className="text-heading-xs font-semibold">{heading}</p>
        <p className="text-body-xs font-normal text-secondary tablet:text-body-sm">
          {description}
        </p>
      </div>
    </div>
  );
};
