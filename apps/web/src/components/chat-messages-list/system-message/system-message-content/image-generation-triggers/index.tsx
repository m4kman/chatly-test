import { ImageStarIcon } from '@repo/icons/image-star-icon';
import { StylesIcon } from '@repo/icons/styles-icon';

import { IntermediateTriggers } from '@/components/intermediate-triggers';
import { TextShimmer } from '@/components/text-shimmer';

export const ImageGenerationTriggers = () => {
  return (
    <IntermediateTriggers.Root>
      <IntermediateTriggers.Item>
        <ImageStarIcon className="stroke-[1.5] text-primary" />
        <TextShimmer duration={3}>Setting up image generation</TextShimmer>
      </IntermediateTriggers.Item>
      <IntermediateTriggers.Item
        className="text-tertiary"
        initial={{
          y: -5,
          filter: 'blur(6px)',
          opacity: 0.4,
          display: 'none',
        }}
        animate={{ y: 0, filter: 'blur(0)', opacity: 1, display: 'flex' }}
        transition={{ duration: 0.4, delay: 3 }}
      >
        <StylesIcon className="size-4 shrink-0 stroke-[1.5]" />
        <span>Interpreting style and details…</span>
      </IntermediateTriggers.Item>
    </IntermediateTriggers.Root>
  );
};
