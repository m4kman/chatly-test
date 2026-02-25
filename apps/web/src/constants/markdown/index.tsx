import type { MarkdownComponents } from '@repo/types/markdown';
import { cn } from '@repo/ui/cn';
import { googleSansFlex } from '@/layouts/root-layout/root-layout.utils';

export const GLOBAL_MARKDOWN_COMPONENTS: MarkdownComponents = {
  h1: ({ children, ...restProps }) => (
    <h1
      {...restProps}
      data-markdown="heading-1"
      className={cn('text-markdown-h1', googleSansFlex.className)}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...restProps }) => (
    <h2
      {...restProps}
      data-markdown="heading-2"
      className={cn('text-markdown-h2', googleSansFlex.className)}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...restProps }) => (
    <h3
      {...restProps}
      data-markdown="heading-3"
      className={cn('text-markdown-h3', googleSansFlex.className)}
    >
      {children}
    </h3>
  ),
  h4: ({ children, ...restProps }) => (
    <h4
      {...restProps}
      data-markdown="heading-4"
      className={cn('text-markdown-h4', googleSansFlex.className)}
    >
      {' '}
      {children}
    </h4>
  ),
  h5: ({ children, ...restProps }) => (
    <h5
      {...restProps}
      data-markdown="heading-5"
      className={cn('text-markdown-h5', googleSansFlex.className)}
    >
      {' '}
      {children}
    </h5>
  ),
  h6: ({ children, ...restProps }) => (
    <h6
      {...restProps}
      data-markdown="heading-6"
      className={cn('text-markdown-h6', googleSansFlex.className)}
    >
      {' '}
      {children}
    </h6>
  ),
  p: ({ children, className, ...restProps }) => (
    <p
      {...restProps}
      data-markdown="paragraph"
      className={cn(className, 'block text-markdown-body')}
    >
      {children}
    </p>
  ),
  blockquote: ({ children, className, ...restProps }) => (
    <blockquote
      {...restProps}
      data-markdown="blockquote"
      className={cn(
        className,
        'flex items-center justify-start gap-4 text-markdown-body font-medium text-primary'
      )}
    >
      <div className="w-0.5 min-w-0.5 self-stretch rounded-full bg-fill-secondary-active" />
      <div>{children}</div>
    </blockquote>
  ),
  pre: ({ children, className, ...restProps }) => (
    <pre
      {...restProps}
      data-markdown="code-block"
      className={cn(
        className,
        'group w-full shrink text-markdown-body whitespace-pre-wrap',
        '[&:has(>code.no-lang)]:flex [&:has(>code.no-lang)]:items-center [&:has(>code.no-lang)]:gap-2 [&:has(>code.no-lang)]:rounded-xl [&:has(>code.no-lang)]:bg-black [&:has(>code.no-lang)]:px-3 [&:has(>code.no-lang)]:py-2 [&:has(>code.no-lang)]:text-inverse-fixed'
      )}
    >
      {children}
    </pre>
  ),
  em: ({ children, ...restProps }) => (
    <em
      {...restProps}
      data-markdown="emphasis"
      className="text-markdown-body italic"
    >
      {children}
    </em>
  ),
  strong: ({ children, ...restProps }) => (
    <strong
      {...restProps}
      data-markdown="strong"
      className="text-markdown-body font-semibold"
    >
      {children}
    </strong>
  ),
  ul: ({ children, className, ...restProps }) => (
    <ul
      {...restProps}
      data-markdown="unordered-list"
      className={cn(
        className,
        'ul group ml-3 flex list-outside list-disc flex-col pl-3'
      )}
    >
      {children}
    </ul>
  ),
  ol: ({ children, className, ...restProps }) => (
    <ol
      {...restProps}
      data-markdown="ordered-list"
      className={cn(
        className,
        'ol group ml-3 flex list-outside list-decimal flex-col pl-3'
      )}
    >
      {children}
    </ol>
  ),
  li: ({ children, className, ...restProps }) => (
    <li
      {...restProps}
      data-markdown="list-item"
      className={cn(className, 'm-0 p-0 text-markdown-body font-normal')}
    >
      {children}
    </li>
  ),
  hr: ({ ...restProps }) => (
    <hr
      {...restProps}
      data-markdown="horizontal-rule"
      className="border-t border-r-0 border-b-0 border-l-0 border-primary"
    />
  ),
};

export const MARKDOWN_CLASSES = {
  list: 'markdownList',
};
