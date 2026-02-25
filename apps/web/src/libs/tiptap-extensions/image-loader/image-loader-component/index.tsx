import type { NodeViewProps } from '@tiptap/core';
import type { FC } from 'react';
import { LoaderIcon } from '@repo/icons/loader';
import { cn } from '@repo/ui/cn';
import { NodeViewWrapper } from '@tiptap/react';

interface ImageLoaderAttributes {
  width: number;
  height: number;
  name: string;
}
export const ImageLoaderComponent: FC<NodeViewProps> = ({ node }) => {
  const attrs = node.attrs as ImageLoaderAttributes;
  return (
    <NodeViewWrapper className="my-4 flex w-full justify-start">
      <div
        className={cn(
          'flex items-center justify-center gap-2 rounded-lg bg-fill'
        )}
        style={{
          width: attrs.width,
          height: attrs.height,
        }}
      >
        <LoaderIcon className="size-5 animate-spin" />
      </div>
    </NodeViewWrapper>
  );
};
