import type { FC } from 'react';

interface FeatureHeaderProps {
  planType: string;
}

export const FeatureHeader: FC<FeatureHeaderProps> = ({ planType }) => {
  return (
    <div className="flex items-center justify-between py-2">
      <p className="text-body-sm text-secondary">
        What&apos;s included in plan
      </p>
      <div className="flex w-full max-w-[130px] items-center justify-between text-label-md font-medium text-primary">
        <p className="flex-1 text-center">Free</p>
        <p className="flex-1 text-center">{planType}</p>
      </div>
    </div>
  );
};
