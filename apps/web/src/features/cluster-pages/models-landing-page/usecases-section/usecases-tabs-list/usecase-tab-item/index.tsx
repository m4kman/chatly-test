import type { FC } from 'react';
import type { UsecaseTabItemProps } from '../../usecases-section.types';

import { Button } from '@repo/ui/button';

export const UsecaseTabItem: FC<UsecaseTabItemProps> = ({
  usecaseTab,
  activeTabId,
  onTabClick,
}) => {
  return (
    <Button
      key={usecaseTab.id}
      variant={activeTabId === usecaseTab.id ? 'secondary' : 'ghost'}
      size="md"
      shape="pill"
      className="text-nowrap"
      onClick={() =>
        onTabClick({
          cardId: usecaseTab.relatedUsecaseCardHeading,
          tabId: usecaseTab.id,
        })
      }
    >
      {usecaseTab.tabTitle}
    </Button>
  );
};
