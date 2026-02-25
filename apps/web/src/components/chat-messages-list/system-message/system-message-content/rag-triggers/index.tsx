import type { FC } from 'react';
import { DocumentIcon } from '@repo/icons/document-icon';
import { GlobeIcon } from '@repo/icons/globe-icon';

import { IntermediateTriggers } from '@/components/intermediate-triggers';
import { TextShimmer } from '@/components/text-shimmer';

import { formatToolCalls } from '../system-message-response.utils';

interface RagTriggersProps {
  content: string[];
}

export const RagTriggers: FC<RagTriggersProps> = ({ content }) => {
  return (
    <IntermediateTriggers.Root>
      <IntermediateTriggers.Item>
        <DocumentIcon className="size-4 shrink-0 text-primary" />
        <TextShimmer duration={3}>Reading your document</TextShimmer>
      </IntermediateTriggers.Item>
      <IntermediateTriggers.Item
        className="text-tertiary"
        initial={{
          y: -5,
          filter: 'blur(6px)',
          opacity: 0,
          display: 'none',
        }}
        animate={{ y: 0, filter: 'blur(0)', opacity: 1, display: 'flex' }}
        transition={{ duration: 0.4, delay: 3 }}
      >
        <GlobeIcon className="size-4 shrink-0 stroke-[1.5]" />
        <span className="line-clamp-1 truncate">
          {formatToolCalls(content)}
        </span>
      </IntermediateTriggers.Item>
    </IntermediateTriggers.Root>
  );
};
