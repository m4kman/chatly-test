import type { MarkdownComponents } from '@repo/types/markdown';
import type { CodeBlockLink } from './faqs.types';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

import Link from 'next/link';

export const FAQ_MARKDOWN_COMPONENTS: MarkdownComponents = {
  a: ({ children, href, className, ...restProps }) => (
    <a
      {...restProps}
      href={href}
      target={href?.includes('mailto') ? '_self' : '_blank'}
      rel={href?.includes('mailto') ? '' : 'noreferrer'}
      className={cn(className, 'text-paragraph-m text-primary underline')}
    >
      {children}
    </a>
  ),
  strong: ({ children, className, ...restProps }) => (
    <strong {...restProps} className={cn(className, 'font-medium')}>
      {children}
    </strong>
  ),
  ul: ({ children, className, ...restProps }) => (
    <ul
      {...restProps}
      className={cn(
        className,
        'mt-2 mb-2 ml-1 flex list-inside list-disc flex-col gap-2'
      )}
    >
      {children}
    </ul>
  ),
  ol: ({ children, className, ...restProps }) => (
    <ol
      {...restProps}
      className={cn(
        className,
        'mt-2 mb-2 ml-1 flex list-inside list-decimal flex-col gap-2'
      )}
    >
      {children}
    </ol>
  ),
  li: ({ children, className, ...restProps }) => (
    <li {...restProps} className={className}>
      {children}
    </li>
  ),
  code: ({ children, className, ...restProps }) => {
    const match = /language-(\w+)/.exec(className || '');
    if (match && match[1] === 'read_more_link') {
      const link: CodeBlockLink = JSON.parse(String(children));
      return (
        <Button
          variant="ghost"
          size="md"
          shape="rect"
          asChild
          className="w-fit"
        >
          <Link href={link.href} target="_blank">
            {link.label} <ArrowUpRightIcon className="size-5" />
          </Link>
        </Button>
      );
    }
    return (
      <code
        {...restProps}
        className={cn('text-body-md font-medium', className)}
        id={String(children)}
      >
        {children}
      </code>
    );
  },
};
