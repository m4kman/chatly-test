import type { ReactNodeViewRendererOptions } from '@tiptap/react';
import { mergeAttributes, Node } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';

import { ImageLoaderComponent } from './image-loader-component';

export const ImageLoader = Node.create({
  name: 'imageLoader',
  group: 'block',
  atom: true,
  draggable: true,

  addAttributes() {
    return {
      width: {
        default: 50,
      },
      height: {
        default: 50,
      },
      name: {
        default: null,
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="image-placeholder"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      mergeAttributes(HTMLAttributes, { 'data-type': 'image-placeholder' }),
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ImageLoaderComponent, {
      className: 'image-loader',
    } as ReactNodeViewRendererOptions);
  },
});
