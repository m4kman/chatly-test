'use client';
import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

import { TooltipProvider } from '@repo/ui/tooltip';
import { motion } from 'motion/react';

import { useUserStoreContext } from '@/stores/user-store';
import { ToolsTouchpointItem } from './tools-touchpoint-item';
import { useToolsTouchpoint } from './use-tools-touchpoint';

export const ToolsTouchpoint: FC<PropsWithClassName> = ({ className }) => {
  const { filteredItems, isProItem, handleItemClick, pendingImagineItem } =
    useToolsTouchpoint();
  const user = useUserStoreContext((state) => state.user);

  if (filteredItems.length === 0) return null;

  return (
    <TooltipProvider delayDuration={200}>
      <motion.div
        className={cn(
          'flex w-full flex-1 flex-wrap justify-center gap-2 tablet:flex-nowrap',
          {
            '-mb-5': !user,
          },
          className
        )}
        initial={{ opacity: 0, height: 0, y: -24 }}
        animate={{ opacity: 1, height: 'auto', y: 0 }}
        transition={{
          duration: 0.7,
          delay: user ? 2.0 : 0,
          ease: [0.25, 0.1, 0.25, 1],
        }}
      >
        {filteredItems.map((item) => (
          <ToolsTouchpointItem
            key={item.title}
            item={item}
            isProItem={isProItem(item)}
            onClick={() => handleItemClick(item)}
            isGenerateImagineHashPending={pendingImagineItem === item.title}
          />
        ))}
      </motion.div>
    </TooltipProvider>
  );
};
