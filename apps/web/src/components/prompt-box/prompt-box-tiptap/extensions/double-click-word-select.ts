import { Extension } from '@tiptap/core';
import { Plugin, PluginKey, TextSelection } from '@tiptap/pm/state';

/**
 * Extension that enables double-click to select a word.
 * This fixes cases where the default browser behavior is being intercepted.
 */
export const DoubleClickWordSelectExtension = Extension.create({
  name: 'doubleClickWordSelect',

  addProseMirrorPlugins: () => {
    return [
      new Plugin({
        key: new PluginKey('doubleClickWordSelect'),
        props: {
          handleDoubleClick(view, pos) {
            const { state } = view;
            const { doc } = state;

            // Get the resolved position
            const $pos = doc.resolve(pos);

            // Get the text content of the parent node
            const parent = $pos.parent;
            if (!parent.isTextblock) return false;

            const text = parent.textContent;
            const offset = $pos.parentOffset;

            // Find word boundaries
            let start = offset;
            let end = offset;

            // Word character pattern (letters, numbers, underscores)
            const isWordChar = (char: string) => /[\w\u00C0-\u024F]/.test(char);

            // Find start of word
            while (start > 0 && isWordChar(text[start - 1])) {
              start--;
            }

            // Find end of word
            while (end < text.length && isWordChar(text[end])) {
              end++;
            }

            // If we found a word (start !== end)
            if (start !== end) {
              const from = $pos.start() + start;
              const to = $pos.start() + end;

              const tr = state.tr.setSelection(
                TextSelection.create(doc, from, to)
              );
              view.dispatch(tr);
              return true;
            }

            return false;
          },
        },
      }),
    ];
  },
});
