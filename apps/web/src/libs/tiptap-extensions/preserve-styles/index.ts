import { Extension } from '@tiptap/core';

export const PreserveAllStyles = Extension.create({
  name: 'preserveAllStyles',

  priority: 1000,

  addGlobalAttributes() {
    return [
      {
        types: [
          'paragraph',
          'textStyle',
          'heading',
          'blockquote',
          'codeBlock',
          'listItem',
          'bulletList',
          'orderedList',
          'horizontalRule',
          'image',
          'resizableImage',
          'link',
          'table',
          'tableRow',
          'tableCell',
          'tableHeader',
          'hardBreak',
          'taskItem',
          'taskList',
          'span',
        ],

        attributes: {
          __hadOriginalStyle: {
            default: false,
            parseHTML: (element) => {
              return element.attributes.length > 0;
            },
            renderHTML: () => {
              return {};
            },
          },

          class: {
            default: null,
            parseHTML: (element) => element.getAttribute('class'),
            renderHTML: (attrs) => {
              if (!attrs.class) return {};
              return { class: attrs.class };
            },
          },

          style: {
            default: null,
            parseHTML: (element) => element.getAttribute('style'),
            renderHTML: (attrs) => {
              if (!attrs.style) return {};
              return { style: attrs.style };
            },
          },

          dataset: {
            default: null,
            parseHTML: (element) => {
              const dataAttrs: Record<string, string> = {};
              Array.from(element.attributes).forEach((attr) => {
                if (attr.name.startsWith('data-')) {
                  dataAttrs[attr.name] = attr.value;
                }
              });
              return Object.keys(dataAttrs).length ? dataAttrs : null;
            },
            renderHTML: (attrs) => {
              if (!attrs.dataset) return {};
              return attrs.dataset;
            },
          },

          originalAttributes: {
            default: null,
            parseHTML: (element) => {
              const otherAttrs: Record<string, string> = {};
              Array.from(element.attributes).forEach((attr) => {
                if (
                  attr.name !== 'style' &&
                  attr.name !== 'class' &&
                  !attr.name.startsWith('data-')
                ) {
                  otherAttrs[attr.name] = attr.value;
                }
              });
              return Object.keys(otherAttrs).length ? otherAttrs : null;
            },
            renderHTML: (attrs) => {
              if (!attrs.originalAttributes) return {};
              return attrs.originalAttributes;
            },
          },
        },
      },
    ];
  },
});
