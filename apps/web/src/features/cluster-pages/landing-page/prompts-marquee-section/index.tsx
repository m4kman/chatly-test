import type { FC } from 'react';
import type { PromptsSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import Marquee from 'react-fast-marquee';

import { PromptsMarqueeItem } from './prompts-marquee-item';

export const PromptsMarqueeSection: FC<PromptsSection> = ({
  promptsMarquees,
  title,
  subtitle,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-16 py-20 desktop:py-32">
      <div className="flex flex-col items-center justify-center gap-2 px-4 tablet:gap-3">
        <h2 className="text-center text-heading-lg font-semibold text-primary tablet:text-heading-2xl laptop:text-heading-xl">
          {title}
        </h2>
        <p className="text-center text-body-xs text-secondary tablet:text-body-md laptop:text-heading-xs">
          {subtitle}
        </p>
      </div>
      <div className="flex w-full flex-col items-center justify-center gap-3">
        {promptsMarquees?.map((marquee, index) => (
          <Marquee
            key={marquee.id}
            direction={index % 2 === 0 ? 'left' : 'right'}
            className="shrink-0"
            speed={30}
          >
            {marquee.prompts.map((prompt) => (
              <PromptsMarqueeItem
                key={prompt.id}
                prompt={prompt.prompt}
                title={prompt.promptTitle}
              />
            ))}
          </Marquee>
        ))}
      </div>
    </div>
  );
};
