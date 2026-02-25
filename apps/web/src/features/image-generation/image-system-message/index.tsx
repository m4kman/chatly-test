import type { FC } from 'react';
import type { ImageGenSystemMessageType } from '@/types/image-generation';
import { cn } from '@repo/ui/cn';

import { Streamdown } from 'streamdown';

import { useImageGenSystemMessage } from './use-image-gen-system-message';

type ImageGenSystemMessageProps = Pick<
  ImageGenSystemMessageType,
  'content' | 'id'
>;

export const ImageGenSystemMessage: FC<ImageGenSystemMessageProps> = ({
  content,
  id,
}) => {
  const { markdownRef, markdownComponents, textToRender } =
    useImageGenSystemMessage({
      id,
      content,
    });

  return (
    <div className="group relative flex w-full justify-start">
      <div className="flex w-full gap-4">
        <div className="w-full min-w-0">
          <div className={cn('flex size-full')}>
            <div
              className={cn('inline-flex max-w-full items-center')}
              translate="no"
              ref={markdownRef}
            >
              <Streamdown
                components={markdownComponents}
                className="w-full text-primary"
              >
                {textToRender}
              </Streamdown>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
