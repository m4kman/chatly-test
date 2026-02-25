import type { FC } from 'react';

interface ModelSelectionItemBannerProps {
  content: string;
}

export const ModelSelectionItemBanner: FC<ModelSelectionItemBannerProps> = ({
  content,
}) => {
  return (
    <div className="rounded-full bg-fill-secondary-active px-1.5 py-0.5 text-label-xs font-bold text-primary uppercase">
      <span>{content}</span>
    </div>
  );
};
