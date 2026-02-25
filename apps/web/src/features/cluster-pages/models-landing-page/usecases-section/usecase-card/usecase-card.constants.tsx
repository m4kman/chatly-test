import type { MarkdownComponents } from '@repo/types/markdown';

export const USE_CASE_CARD_CONSTANTS: MarkdownComponents = {
  h4: ({ children, ...restProps }) => (
    <h4
      {...restProps}
      className="mb-3 text-heading-xs font-medium text-secondary"
      id={String(children)}
    >
      {children}
    </h4>
  ),
  ul: ({ children, ...restProps }) => (
    <ul
      {...restProps}
      className="ul group ml-3 flex list-outside list-disc flex-col pl-3"
    >
      {children}
    </ul>
  ),
  li: ({ children, ...restProps }) => (
    <li {...restProps} className="p-0 text-body-md font-medium text-secondary">
      {children}
    </li>
  ),
  p: ({ children, ...restProps }) => (
    <p {...restProps} className="text-body-md font-medium text-secondary">
      {children}
    </p>
  ),
};
