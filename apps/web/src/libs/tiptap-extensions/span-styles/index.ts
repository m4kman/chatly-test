import { Node } from '@tiptap/core';

export const SpanStyles = Node.create({
  name: 'spanStyles',
  group: 'inline',
  inline: true,
  atom: true,
  priority: 1000,

  addAttributes() {
    return {
      style: {
        default: null,
        parseHTML: (element) => element.style?.cssText || null,
      },
      class: {
        default: null,
        parseHTML: (element) => element.getAttribute('class'),
      },
      text: {
        default: '',
        parseHTML: (element) => element.textContent || '',
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'span[style]',
        priority: 60,
      },
    ];
  },

  renderHTML({ node }) {
    const attrs: Record<string, string> = {};
    if (node.attrs.style) attrs.style = node.attrs.style;
    if (node.attrs.class) attrs.class = node.attrs.class;
    return ['span', attrs, node.attrs.text];
  },
});
