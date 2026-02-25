import type { MarkdownComponents } from '@repo/types/markdown';
import { cn } from '@repo/ui/cn';

export const MINI_APP_Z_FOLD_SECTION_ITEM_MARKDOWN_COMPONENTS: MarkdownComponents =
  {
    p: ({ children, className, ...restProps }) => (
      <p
        {...restProps}
        className={cn(
          'text-body-xs text-secondary tablet:text-body-md desktop-sm:text-body-lg',
          className
        )}
      >
        {children}
      </p>
    ),
    ul: ({ children, className, ...restProps }) => (
      <ul
        {...restProps}
        className={cn(
          'ul group ml-3 flex list-outside list-disc flex-col pl-3',
          className
        )}
      >
        {children}
      </ul>
    ),
    ol: ({ children, className, ...restProps }) => (
      <ol
        {...restProps}
        className={cn(
          'ol group ml-3 flex list-outside list-decimal flex-col pl-3',
          className
        )}
      >
        {children}
      </ol>
    ),
    li: ({ children, className, ...restProps }) => (
      <li
        {...restProps}
        className={cn(
          'mb-2 p-0 text-body-xs text-secondary tablet:text-body-md desktop-sm:text-body-lg',
          className
        )}
      >
        {children}
      </li>
    ),
    a: ({ children, ...restProps }) => (
      <a
        {...restProps}
        target="_blank"
        rel="noopener noreferrer"
        className="text-body-xs text-brand transition-all duration-500 hover:text-brand-hover hover:underline tablet:text-body-md desktop-sm:text-body-lg"
      >
        {children}
      </a>
    ),
  };
