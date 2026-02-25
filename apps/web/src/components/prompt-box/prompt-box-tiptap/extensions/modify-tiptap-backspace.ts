import { Extension } from '@tiptap/core';

export const ModifyTiptapBackspaceExtension = Extension.create({
  name: 'modifiedBackspaceExtension',

  addKeyboardShortcuts: () => {
    return {
      Backspace: ({ editor }) => {
        const { state } = editor;
        const { selection } = state;
        const { $from } = selection;

        // Check if we're in a list item
        const isInList = editor.isActive('listItem');
        if (!isInList) {
          return false; // Let default backspace behavior handle it
        }

        // Find the list item node
        let listItemDepth = $from.depth;
        while (
          listItemDepth > 0 &&
          $from.node(listItemDepth).type.name !== 'listItem'
        ) {
          listItemDepth--;
        }

        if (listItemDepth === 0) {
          return false;
        }

        const listItemNode = $from.node(listItemDepth);
        const isListItemEmpty = listItemNode.textContent.length === 0;

        // Check if cursor is at the start of the list item
        const listItemStart = $from.start(listItemDepth);
        const isAtStartOfListItem = $from.pos - listItemStart <= 1;

        // Lift if the list item is empty OR cursor is at the very start
        if (isListItemEmpty || isAtStartOfListItem) {
          return editor.commands.liftListItem('listItem');
        }

        return false; // Let default backspace behavior handle non-empty list items
      },
    };
  },
});
