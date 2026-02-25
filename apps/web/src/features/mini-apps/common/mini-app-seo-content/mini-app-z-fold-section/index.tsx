import type { FC } from 'react';

import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';

import { MiniAppZFoldSectionItem } from './mini-app-z-fold-section-item';

export const MiniAppZFoldSection: FC = () => {
  const { appZFoldSection } = useMiniAppContext();

  if (!appZFoldSection || appZFoldSection.zFoldItems.length === 0) return null;

  return (
    <div className="mx-auto flex w-full max-w-[1168px] flex-col items-center justify-center gap-16 pt-20 pb-10 tablet:gap-32">
      {appZFoldSection.zFoldItems.map((item, index) => {
        const isEven = index % 2 === 0;
        return (
          <MiniAppZFoldSectionItem key={item.id} isEven={isEven} {...item} />
        );
      })}
    </div>
  );
};
