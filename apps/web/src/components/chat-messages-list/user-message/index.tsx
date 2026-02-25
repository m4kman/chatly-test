import type { FC } from 'react';
import type { SelectionInfo } from '@/types/ai-docs';
import type {
  ChatTextContent,
  Content,
  DocumentContent,
  ImageContent,
} from '@/types/chat';
import { ArrowRightBendDownIcon } from '@repo/icons/arrow-right-bend-down';

import { cn } from '@repo/ui/cn';
import { memo, useMemo } from 'react';
import { PromptDocumentPreview } from '@/components/prompt-box/files-preview/prompt-document-preview';

import { ImagePreview } from '../image-preview';

import { renderUserMessageContent } from './user-message.utils';

interface UserMessageComponentProps {
  id: string;
  content: Content[];
  selectionInfo?: SelectionInfo;
}

const UserMessageComponent: FC<UserMessageComponentProps> = ({
  id,
  content,
  selectionInfo,
}) => {
  const { images, documents, text } = useMemo(() => {
    const imgs = content.filter(
      (item): item is ImageContent => item.type === 'image_url'
    );
    const docs = content.filter(
      (item): item is DocumentContent => item.type === 'file'
    );
    const txt = content.find(
      (item): item is ChatTextContent => item.type === 'text'
    )!;
    return { images: imgs, documents: docs, text: txt };
  }, [content]);

  const renderedContent = useMemo(
    () => (text ? renderUserMessageContent(text.text) : ''),
    [text]
  );

  return (
    <div className="group relative flex w-full justify-end overflow-hidden">
      <div className="w-full max-w-64 tablet:max-w-[364px] laptop:max-w-[512px]">
        <div className="flex w-full flex-col items-end gap-2">
          <div
            className={cn('hidden w-full flex-wrap justify-end gap-2', {
              flex: images.length > 0,
            })}
          >
            {images.map((image) => (
              <ImagePreview
                key={image.file_url.url}
                type="user_image"
                src={image.file_url.url}
                messageId={id}
              />
            ))}
          </div>

          {documents.map((document) => (
            <PromptDocumentPreview
              key={document.id}
              type={document.mimetype}
              name={document.file_url.meta_data.name}
            />
          ))}

          {selectionInfo && (
            <div className="mb-2 flex items-start justify-center gap-4 px-2">
              <ArrowRightBendDownIcon className="size-[18px] shrink-0 text-tertiary" />
              <p className="line-clamp-3 text-label-md text-tertiary">
                {selectionInfo.text}
              </p>
            </div>
          )}

          {renderedContent && (
            <div
              className="flex max-w-full min-w-0 flex-col justify-end overflow-hidden rounded-2xl bg-surface-secondary px-4 py-3 text-primary [&_span]:text-markdown-body"
              translate="no"
            >
              {renderedContent}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const UserMessage = memo(UserMessageComponent);
