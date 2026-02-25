import type { RawCommands } from '@tiptap/core';
import type { EditorState, Transaction } from '@tiptap/pm/state';
import { Node } from '@tiptap/core';

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    indent: {
      indent: () => ReturnType;
      outdent: () => ReturnType;
    };
  }
}

export const Indent = Node.create({
  name: 'indent',

  addGlobalAttributes() {
    return [
      {
        types: ['paragraph', 'heading'],
        attributes: {
          indent: {
            default: 0,
            parseHTML: (element) =>
              Number.parseInt(element.style.marginLeft, 10) || 0,
            renderHTML: (attributes) => {
              if (attributes.indent === 0) return {};
              return {
                style: `margin-left: ${attributes.indent}px;`,
              };
            },
          },
        },
      },
    ];
  },

  addCommands() {
    return {
      indent:
        () =>
        ({
          state,
          dispatch,
        }: {
          state: EditorState;
          dispatch: (tr: Transaction) => void;
        }) => {
          const { tr, selection } = state;
          const { from, to } = selection;

          state.doc.nodesBetween(from, to, (node, pos) => {
            if (
              node.type.name === 'paragraph' ||
              node.type.name === 'heading'
            ) {
              const current = node.attrs.indent || 0;
              tr.setNodeMarkup(pos, undefined, {
                ...node.attrs,
                indent: current + 24,
              });
            }
          });

          if (dispatch) dispatch(tr);
          return true;
        },

      outdent:
        () =>
        ({
          state,
          dispatch,
        }: {
          state: EditorState;
          dispatch: (tr: Transaction) => void;
        }) => {
          const { tr, selection } = state;
          const { from, to } = selection;

          state.doc.nodesBetween(from, to, (node, pos) => {
            if (
              node.type.name === 'paragraph' ||
              node.type.name === 'heading'
            ) {
              const current = node.attrs.indent || 0;
              const next = Math.max(0, current - 24);

              tr.setNodeMarkup(pos, undefined, {
                ...node.attrs,
                indent: next,
              });
            }
          });

          if (dispatch) dispatch(tr);
          return true;
        },
    } as Partial<RawCommands>;
  },
});
