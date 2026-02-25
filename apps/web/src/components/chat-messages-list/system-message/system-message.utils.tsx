'use client';

import type {
  CustomMarkdownComponents,
  GetMarkdownComponentsParams,
} from './use-system-message.types';
import { clientEnv } from '@repo/env/client';
import { cn } from '@repo/ui/cn';
import { ScrollArea, ScrollBar } from '@repo/ui/scroll-area';

import * as React from 'react';
import { YouTubeVideoPlayer } from '@/components/youtube-video-player';

import { GLOBAL_MARKDOWN_COMPONENTS } from '@/constants/markdown';

import { ImagePreview } from '../image-preview';
import { Citation } from './citation';

export const getMarkdownComponents = ({
  messageId,
  userId,
}: GetMarkdownComponentsParams): CustomMarkdownComponents => ({
  ...GLOBAL_MARKDOWN_COMPONENTS,
  a: ({ href, title, children, ...restProps }) => {
    if (href?.startsWith('cite://')) {
      return (
        <Citation
          href={href.replace('cite://', '')}
          title={String(children)}
          messageId={messageId}
        />
      );
    }

    if (href?.startsWith('citevid://')) {
      return (
        <YouTubeVideoPlayer
          src={href.replace('citevid://', '')}
          title="Test video"
        />
      );
    }

    return (
      <a
        href={href}
        {...restProps}
        data-markdown="link"
        target="_blank"
        rel="noopener noreferrer"
        className="cursor-pointer text-markdown-body text-primary underline decoration-dotted transition-all duration-500 hover:text-brand"
      >
        {children}
      </a>
    );
  },

  table: ({ children, className, ...restProps }) => {
    return (
      <div
        data-markdown="table"
        className={cn('relative scrollbar-none w-full min-w-px overflow-auto')}
      >
        <ScrollArea type="auto" className="flex flex-col gap-2">
          <table
            {...restProps}
            className={cn(
              className,
              'w-full border-separate border-spacing-0 rounded-xl text-primary'
            )}
          >
            {children}
          </table>
          <ScrollBar className="h-2 pr-6" orientation="horizontal" />
        </ScrollArea>
      </div>
    );
  },
  tbody: ({ children, className, ...restProps }) => (
    <tbody {...restProps} className={cn(className, 'group')}>
      {children}
    </tbody>
  ),
  tr: ({ children, className, ...restProps }) => (
    <tr
      {...restProps}
      className={cn(className, '[&:last-child>td]:border-none')}
    >
      {children}
    </tr>
  ),
  td: ({ children, className, ...restProps }) => (
    <td
      {...restProps}
      className={cn(
        className,
        'border-b border-secondary py-3 pr-6 pl-3 text-left align-top text-markdown-h6 first:pl-0'
      )}
    >
      {children}
    </td>
  ),
  th: ({ children, className, ...restProps }) => (
    <th
      {...restProps}
      className={cn(
        className,
        'border-b border-secondary py-3 pr-6 pl-3 text-left align-top text-markdown-h4 font-medium first:pl-0'
      )}
    >
      {children}
    </th>
  ),
  img: ({ alt, src }) => {
    const imageBaseUrl = clientEnv.NEXT_PUBLIC_AWS_BASE_SIGNED_URL.concat(
      '/',
      userId === '' ? clientEnv.NEXT_PUBLIC_DEFAULT_USER_ID : userId
    );

    const sourceUrl = src?.toString();

    if (alt?.startsWith('cite-image://')) {
      return (
        <ImagePreview
          type="system_image"
          src={sourceUrl}
          messageId={messageId}
          isDownload={false}
          placeholder="Loading image"
        />
      );
    }

    if (sourceUrl?.startsWith('http')) {
      return (
        <ImagePreview
          type="system_image"
          src={sourceUrl}
          messageId={messageId}
        />
      );
    }

    return (
      <ImagePreview
        type="system_image"
        src={imageBaseUrl.concat('_', sourceUrl ?? '')}
        messageId={messageId}
      />
    );
  },

  error: ({ children }) => {
    return (
      <span className="text-markdown-body font-medium text-error-50">
        {children}
      </span>
    );
  },
  correct: ({ children }) => {
    return (
      <span className="text-markdown-body font-medium text-success-50">
        {children}
      </span>
    );
  },
});
