import { Extension } from '@tiptap/core';
import { Fragment, Slice } from '@tiptap/pm/model';
import { Plugin, PluginKey } from '@tiptap/pm/state';

/**
 * Extension that preserves multiple consecutive newlines when pasting plain text.
 * By default, TipTap/ProseMirror collapses multiple newlines into single paragraph breaks
 * because it uses /(?:\r\n?|\n)+/ regex which matches "one or more" newlines.
 * This extension manually handles paste to preserve empty lines between paragraphs.
 * ref: https://unpkg.com/prosemirror-view@1.27.0/src/clipboard.ts, search for /(?:\r\n?|\n)+/
 */

export const PreserveNewlinesPasteExtension = Extension.create({
  name: 'preserveNewlinesPaste',

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey('preserveNewlinesPaste'),
        props: {
          handlePaste: (view, event) => {
            const text = event.clipboardData?.getData('text/plain');
            const html = event.clipboardData?.getData('text/html');

            // If there's HTML content (e.g., from a rich text source), let default handling occur
            // unless we also have plain text to preserve
            if (!text) {
              return false;
            }

            // If HTML is present but no special newlines in text, let default handle it
            if (html && !text.includes('\n')) {
              return false;
            }

            const { state, dispatch } = view;
            const { schema, tr } = state;

            // Normalize CRLF to LF to handle Windows line endings consistently
            const normalizedText = text
              .replace(/\r\n/g, '\n')
              .replace(/\r/g, '\n');

            // Split on each individual newline (NOT on "one or more" newlines)
            // This preserves empty lines as empty strings in the array
            const lines = normalizedText.split('\n');

            // Multiple lines - create paragraph nodes
            const paragraphType = schema.nodes.paragraph;
            if (!paragraphType) {
              // Fallback if no paragraph type in schema
              return false;
            }

            const paragraphs = lines.map((line) => {
              if (line === '') {
                // Empty line becomes an empty paragraph
                return paragraphType.create();
              }
              // Non-empty line becomes a paragraph with text content
              return paragraphType.create(null, schema.text(line));
            });

            // Create a slice with openStart=1 and openEnd=1
            // This allows the first/last paragraphs to merge with surrounding content
            // when pasting in the middle of existing text
            const fragment = Fragment.fromArray(paragraphs);
            const slice = new Slice(fragment, 1, 1);

            // Replace the current selection with the pasted content
            dispatch(tr.replaceSelection(slice).scrollIntoView());

            return true;
          },
        },
      }),
    ];
  },
});
