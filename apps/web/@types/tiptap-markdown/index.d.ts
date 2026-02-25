import '@tiptap/core';

declare module '@tiptap/core' {
  interface Commands {
    markdown: {
      /**
       * Convert current document to Markdown
       */
      getMarkdown: () => string;
    };
  }

  interface Storage {
    markdown: {
      getMarkdown: () => string;
    };
  }
}
