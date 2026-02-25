'use client';

import { useEffect, useState } from 'react';

import { IntermediateTriggers } from '@/components/intermediate-triggers';
import { TextShimmer } from '@/components/text-shimmer';

import { GENERIC_TRIGGERS } from './generic-trigger.constants';

export const GenericTrigger = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(
      () =>
        setCurrentIndex(
          (prevIndex) => (prevIndex + 1) % GENERIC_TRIGGERS.length
        ),
      3000
    );

    return () => clearInterval(intervalId);
  }, []);

  return (
    <IntermediateTriggers.Root>
      <IntermediateTriggers.Item
        key={currentIndex}
        initial={{
          opacity: 0.4,
        }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <TextShimmer duration={3}>{GENERIC_TRIGGERS[currentIndex]}</TextShimmer>
      </IntermediateTriggers.Item>
    </IntermediateTriggers.Root>
  );
};
