'use client';

import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { motion } from 'motion/react';

export const ChatStreamLoader: FC<PropsWithClassName> = ({ className }) => {
  return (
    <motion.span
      animate={{
        scale: [0.9, 1.1, 0.9],
      }}
      transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
      className={cn(
        'ml-1 inline-flex size-3 rounded-full bg-inverse',
        className
      )}
    />
  );
};
