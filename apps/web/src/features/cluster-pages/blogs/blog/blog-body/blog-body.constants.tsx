import type { MarkdownComponents } from '@repo/types/markdown';
import type { CodeBlockCTA } from './blog-body.type';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

import Link from 'next/link';

import { setAnalyticsTermInSessionStorage } from '@/utils/analytic-events/cta';

export const BLOG_BODY_MARKDOWN_COMPONENTS: MarkdownComponents = {
  h1: ({ children, ...restProps }) => (
    <h1
      {...restProps}
      className="mb-4 text-heading-lg font-semibold"
      id={String(children)}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...restProps }) => (
    <h2
      {...restProps}
      className="text-heading-md font-semibold"
      id={String(children)}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...restProps }) => (
    <h3
      {...restProps}
      className="text-heading-xs font-semibold"
      id={String(children)}
    >
      {children}
    </h3>
  ),
  h4: ({ children, ...restProps }) => (
    <h4
      {...restProps}
      className="-mb-5 text-body-md font-semibold"
      id={String(children)}
    >
      {children}
    </h4>
  ),
  h5: ({ children, ...restProps }) => (
    <h5
      {...restProps}
      className="text-body-lg font-semibold"
      id={String(children)}
    >
      {children}
    </h5>
  ),
  h6: ({ children, ...restProps }) => (
    <h6
      {...restProps}
      className="text-body-md font-semibold"
      id={String(children)}
    >
      {children}
    </h6>
  ),
  p: ({ children, className, ...restProps }) => (
    <p
      {...restProps}
      className={cn('mb-2 w-full text-left text-body-md', className)}
      id={String(children)}
    >
      {children}
    </p>
  ),
  blockquote: ({ children, className, ...restProps }) => (
    <blockquote
      {...restProps}
      className={cn(
        'flex items-center justify-start gap-4 text-body-md font-medium text-primary [&+pre]:mt-2 [&>div>p]:mb-0',
        className
      )}
    >
      <div className="w-1 min-w-1 self-stretch rounded-full bg-fill-secondary-active" />
      <div>{children}</div>
    </blockquote>
  ),
  pre: ({ children, className, ...restProps }) => (
    <pre
      {...restProps}
      className={cn(
        'group w-full shrink text-body-md whitespace-pre-wrap',
        '[&:has(>code.no-lang)]:flex [&:has(>code.no-lang)]:items-center [&:has(>code.no-lang)]:gap-2 [&:has(>code.no-lang)]:rounded-xl [&:has(>code.no-lang)]:bg-black [&:has(>code.no-lang)]:px-3 [&:has(>code.no-lang)]:py-2 [&:has(>code.no-lang)]:text-inverse-fixed',
        className
      )}
    >
      {children}
    </pre>
  ),
  em: ({ children, ...restProps }) => (
    <em {...restProps} className="text-body-md italic">
      {children}
    </em>
  ),
  strong: ({ children, ...restProps }) => (
    <strong {...restProps} className="text-body-md font-bold">
      {children}
    </strong>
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
      className={cn('mb-2 p-0 text-body-md font-normal', className)}
    >
      {children}
    </li>
  ),
  a: ({ children, ...restProps }) => (
    <a
      {...restProps}
      target="_blank"
      rel="noopener noreferrer"
      className="text-body-md text-brand transition-all duration-500 hover:text-brand-hover hover:underline"
    >
      {children}
    </a>
  ),
  hr: ({ ...restProps }) => (
    <hr
      {...restProps}
      className="border-t border-r-0 border-b-0 border-l-0 border-secondary"
    />
  ),
  code: ({ children, className, ...restProps }) => {
    const match = /language-(\w+)/.exec(className || '');
    if (match && match[1] === 'CTA') {
      const cta = JSON.parse(String(children)) as CodeBlockCTA;
      return (
        <div className="mt-2 mb-4 flex items-center justify-between gap-4 rounded-2xl border border-brand bg-surface-brand p-4 font-googleSansFlex tablet:flex-row tablet:px-6 tablet:py-6 laptop:flex-col laptop:items-center laptop:py-4 desktop:flex-row desktop:gap-8 desktop:px-8 desktop:py-7">
          <div className="flex flex-col items-start justify-center gap-2">
            <h3 className="text-body-md font-semibold tablet:text-heading-xs">
              {cta.title}
            </h3>
            <p className="hidden text-label-sm tablet:block">
              {cta.description}
            </p>
          </div>
          <Link href={cta.link}>
            <Button
              variant="primary"
              size="sm"
              className="min-w-[120px] rounded-xl px-3 py-2 text-body-md font-medium"
              onClick={() => {
                setAnalyticsTermInSessionStorage(
                  ANALYTICS_SESSION_STORAGE_KEYS.SIGN_UP_CTA,
                  cta.buttonText
                );
              }}
            >
              {cta.buttonText}
            </Button>
          </Link>
        </div>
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
  img: ({ children, className, ...restProps }) => {
    if (!restProps.src) return null;

    const { width, height, ...imageProps } = restProps;
    return (
      <div className="relative h-[224px] w-full shrink-0 overflow-hidden rounded-2xl tablet:h-[317px] laptop:h-[264px] desktop:h-[396px]">
        <Image
          {...imageProps}
          fill
          src={imageProps.src?.toString() || ''}
          alt={imageProps.alt || ''}
          className={cn('object-cover', className)}
          id={String(children)}
        />
      </div>
    );
  },
};

export const MARKDOWN_CLASSES = {
  list: 'markdownList',
};
