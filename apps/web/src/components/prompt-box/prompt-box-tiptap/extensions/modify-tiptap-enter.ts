import { Extension } from '@tiptap/core';

export const ModifyTiptapEnterExtension = Extension.create({
  name: 'modifiedEnterExtension',

  addKeyboardShortcuts: () => {
    return {
      Enter: () => {
        if (typeof window !== 'undefined' && window.innerWidth > 768) {
          return true; // Guys We Prevent default Enter behavior on screens bigger than tablet and allow it to submit the form
        }
        return false; // Guys We Allow Enter normally on small mobile screens to add a new line and allow only tapping the submit button to submit the form
      },
      'Shift-Enter': ({ editor }) =>
        editor.commands.first(({ commands }) => [
          () => commands.newlineInCode(),
          () => commands.splitListItem('listItem'),
          () => commands.liftEmptyBlock(),
          () => commands.splitBlock(),
        ]),
    };
  },
});
