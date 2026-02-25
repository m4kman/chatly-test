'use client';

import type { FC, ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { IntermediateTriggers } from '@/components/intermediate-triggers';
import { TextShimmer } from '@/components/text-shimmer';

import { formatToolCalls } from '../system-message-response.utils';

interface GenericDocsTriggerProps {
  content: string[];
  items: string[];
  primaryIcon: ReactNode;
  secondaryIcon: ReactNode;
  analyzingText?: string;
}

export const GenericDocsTrigger: FC<GenericDocsTriggerProps> = ({
  content,
  items,
  primaryIcon,
  secondaryIcon,
  analyzingText,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!items.length) return () => {};

    const intervalId = setInterval(
      () => setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length),
      1200
    );

    return () => clearInterval(intervalId);
  }, [items]);

  return (
    <IntermediateTriggers.Root>
      <IntermediateTriggers.Item>
        {primaryIcon}
        <TextShimmer duration={3} className="line-clamp-1 truncate">
          {formatToolCalls(content)}
        </TextShimmer>
      </IntermediateTriggers.Item>
      {items.length > 0 && (
        <IntermediateTriggers.Item className="flex items-start text-tertiary">
          {secondaryIcon}
          <div className="flex">
            <AnimatePresence mode="popLayout">
              {analyzingText && <span>{analyzingText}&nbsp;</span>}
              <motion.span
                key={currentIndex}
                initial={{
                  y: -5,
                  filter: 'blur(4px)',
                  opacity: 0,
                }}
                animate={{ y: 0, filter: 'blur(0)', opacity: 1 }}
                exit={{ y: 5, filter: 'blur(4px)', opacity: 0 }}
                className="text-left text-wrap"
              >
                {items[currentIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </IntermediateTriggers.Item>
      )}
    </IntermediateTriggers.Root>
  );
};
