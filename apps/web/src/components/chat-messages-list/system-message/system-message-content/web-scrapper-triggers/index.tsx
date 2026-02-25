import type { FC } from 'react';
import { GlobeIcon } from '@repo/icons/globe-icon';
import { LinkIcon } from '@repo/icons/link-icon';
import { useMemo } from 'react';

import { IntermediateTriggers } from '@/components/intermediate-triggers';
import { TextShimmer } from '@/components/text-shimmer';

import { formatToolCalls } from '../system-message-response.utils';

interface WebScrapperTriggersProps {
  content: string[];
}

export const WebScrapperTriggers: FC<WebScrapperTriggersProps> = ({
  content,
}) => {
  const genericText = useMemo(
    () =>
      content.length > 1
        ? 'Reading the links you shared'
        : 'Reading the link you shared',
    [content]
  );
  return (
    <IntermediateTriggers.Root>
      <IntermediateTriggers.Item>
        <LinkIcon className="text-primary" />
        <TextShimmer duration={3}>{genericText}</TextShimmer>
      </IntermediateTriggers.Item>
      <IntermediateTriggers.Item
        className="text-tertiary"
        initial={{
          y: -10,
          filter: 'blur(4px)',
          opacity: 0,
          display: 'none',
        }}
        animate={{ y: 0, filter: 'blur(0)', opacity: 1, display: 'flex' }}
        transition={{ duration: 0.3, delay: 3 }}
      >
        <GlobeIcon className="size-4 shrink-0 stroke-[1.5]" />
        <span className="line-clamp-1 truncate">
          {formatToolCalls(content)}
        </span>
      </IntermediateTriggers.Item>
    </IntermediateTriggers.Root>
  );
};
