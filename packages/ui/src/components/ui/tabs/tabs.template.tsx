import type { FC } from 'react';

import type {
  TabsListVariantsProps,
  TabsTriggerVariantsProps,
} from './tabs.utils';
import { CircleIcon } from '@repo/icons/circle';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '.';

interface TabsTemplateProps {
  size?: TabsListVariantsProps['size'];
  variant?: TabsTriggerVariantsProps['variant'];
  showStartSlot?: boolean;
  showEndSlot?: boolean;
}

export const TabsTemplate: FC<TabsTemplateProps> = ({
  size = 'md',
  variant = 'primary',
  showStartSlot = false,
  showEndSlot = false,
}) => {
  const getIconSize = () => {
    switch (size) {
      case 'sm':
        return 14;
      case 'md':
        return 16;
      case 'lg':
        return 18;
      default:
        return 16;
    }
  };

  const iconSize = getIconSize();
  const startSlot = showStartSlot ? (
    <CircleIcon className={`size-[${iconSize}px]`} />
  ) : null;
  const endSlot = showEndSlot ? (
    <CircleIcon className={`size-[${iconSize}px]`} />
  ) : null;

  return (
    <Tabs defaultValue="favorite" className="w-[300px]">
      <TabsList size={size}>
        <TabsTrigger
          value="favorite"
          size={size}
          variant={variant}
          startSlot={startSlot}
          endSlot={endSlot}
        >
          Favorite
        </TabsTrigger>
        <TabsTrigger
          value="social-media"
          size={size}
          variant={variant}
          startSlot={startSlot}
          endSlot={endSlot}
        >
          Social Media
        </TabsTrigger>
        <TabsTrigger
          value="fun"
          size={size}
          variant={variant}
          startSlot={startSlot}
          endSlot={endSlot}
        >
          Fun
        </TabsTrigger>
        <TabsTrigger
          value="work"
          size={size}
          variant={variant}
          startSlot={startSlot}
          endSlot={endSlot}
        >
          Work
        </TabsTrigger>
      </TabsList>
      <TabsContent value="favorite" className="text-primary">
        You can favorite your favorite tabs here.
      </TabsContent>
      <TabsContent value="social-media" className="text-primary">
        You can add your social media accounts here.
      </TabsContent>
      <TabsContent value="fun" className="text-primary">
        You can add your fun tabs here.
      </TabsContent>
      <TabsContent value="work" className="text-primary">
        You can add your work tabs here.
      </TabsContent>
    </Tabs>
  );
};
