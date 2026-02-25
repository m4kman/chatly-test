'use client';

import type { FC } from 'react';
import type { ImageGenUserMessageType } from '@/types/image-generation';
import { ArrowRightBendDownIcon } from '@repo/icons/arrow-right-bend-down';
import { isEmpty } from 'lodash';
import Image from 'next/image';

import { useMemo } from 'react';
import { renderUserMessageContent } from '@/components/chat-messages-list/user-message/user-message.utils';
import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';

type ImageGenUserMessageProps = Pick<
  ImageGenUserMessageType,
  'id' | 'content' | 'input_images'
>;

export const ImageGenUserMessage: FC<ImageGenUserMessageProps> = ({
  content,
  input_images: inputImages,
  id,
}) => {
  const { messagesMeta } = useImageGenContext();

  const isMetaImagePreset = useMemo(
    () => !isEmpty(messagesMeta) && messagesMeta[id] && messagesMeta[id].image,
    [id, messagesMeta]
  );

  const renderedContent = useMemo(
    () => renderUserMessageContent(content),
    [content]
  );

  return (
    <div className="group relative flex w-full justify-end">
      <div className="max-w-64 tablet:max-w-[364px] laptop:max-w-[554px]">
        <div className="flex flex-col items-end gap-[10px] tablet:gap-4">
          <div className="flex flex-col space-y-2.5">
            {isMetaImagePreset && (
              <div className="flex items-center gap-2">
                <ArrowRightBendDownIcon className="size-[18px] text-tertiary" />
                <Image
                  src={messagesMeta[id].image}
                  alt="Generated asset"
                  width={32}
                  height={32}
                  className="size-8 rounded-lg bg-surface object-cover opacity-65"
                />
              </div>
            )}

            <div className="flex gap-2">
              {inputImages.map((asset) => (
                <div
                  key={asset}
                  className="relative size-16 overflow-hidden rounded-xl tablet:size-24 desktop-sm:size-32"
                >
                  <Image
                    fill
                    src={asset}
                    alt="Uploaded asset"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          <div
            className="flex w-full max-w-fit flex-col justify-end rounded-2xl bg-surface-secondary px-4 py-3 wrap-break-word text-primary [&_span]:text-markdown-body"
            translate="no"
          >
            {renderedContent}
          </div>
        </div>
      </div>
    </div>
  );
};
