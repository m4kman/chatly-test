import type { MarkdownComponents } from '@repo/types/markdown';

export const USE_CASE_CAROUSEL_CONSTANTS: MarkdownComponents = {
  p: ({ children, ...restProps }) => (
    <p
      {...restProps}
      className="max-w-4xl grow text-center text-body-sm font-medium text-primary tablet:text-heading-sm"
    >
      {children}
    </p>
  ),
};
