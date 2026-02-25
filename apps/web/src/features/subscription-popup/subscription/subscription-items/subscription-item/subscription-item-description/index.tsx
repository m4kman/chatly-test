import type { FC } from 'react';

interface SubscriptionItemDescriptionProps {
  description: string;
}

export const SubscriptionItemDescription: FC<
  SubscriptionItemDescriptionProps
> = ({ description }) => {
  return <p className="w-full text-label-sm text-secondary">{description}</p>;
};
