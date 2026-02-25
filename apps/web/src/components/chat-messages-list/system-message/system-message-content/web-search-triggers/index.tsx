'use client';

import type { FC } from 'react';
import type { SystemWebSearchResult } from '@/types/chat';
import { GlobeIcon } from '@repo/icons/globe-icon';
import { SearchIcon } from '@repo/icons/search';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { parse } from 'tldts';
import { Counter } from '@/components/counter';
import { IntermediateTriggers } from '@/components/intermediate-triggers';
import { TextShimmer } from '@/components/text-shimmer';

import { formatToolCalls } from '../system-message-response.utils';

interface WebSearchTriggersProps {
  content: string[];
  searchResults: SystemWebSearchResult[];
}

export const WebSearchTriggers: FC<WebSearchTriggersProps> = ({
  content,
  searchResults,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!searchResults.length) return () => {};

    const intervalId = setInterval(
      () =>
        setCurrentIndex((prevIndex) => (prevIndex + 1) % searchResults.length),
      1200
    );

    return () => clearInterval(intervalId);
  }, [searchResults]);

  return (
    <IntermediateTriggers.Root>
      <IntermediateTriggers.Item>
        <SearchIcon className="size-4 shrink-0 stroke-2" />
        <TextShimmer duration={3} className="line-clamp-1 truncate">
          {formatToolCalls(content)}
        </TextShimmer>
        {searchResults.length > 0 && (
          <div className="flex text-tertiary">
            <Counter
              key={searchResults.length}
              number={searchResults.length}
              duration={0.8}
            />
            <span>&nbsp;results</span>
          </div>
        )}
      </IntermediateTriggers.Item>
      {searchResults.length > 0 && (
        <IntermediateTriggers.Item className="text-tertiary">
          <GlobeIcon className="size-4 shrink-0 stroke-[1.5]" />
          <div className="flex">
            <AnimatePresence mode="popLayout">
              <span>Browsing&nbsp;</span>
              <motion.span
                key={currentIndex}
                initial={{
                  y: -5,
                  filter: 'blur(4px)',
                  opacity: 0,
                }}
                animate={{ y: 0, filter: 'blur(0)', opacity: 1 }}
                exit={{ y: 5, filter: 'blur(4px)', opacity: 0 }}
              >
                {parse(searchResults[currentIndex].url).hostname}/...
              </motion.span>
            </AnimatePresence>
          </div>
        </IntermediateTriggers.Item>
      )}
    </IntermediateTriggers.Root>
  );
};
