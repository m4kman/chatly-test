'use client';

import type {
  CustomMarkdownComponents,
  GetMarkdownComponentsParams,
} from './use-system-message.types';
import { clientEnv } from '@repo/env/client';
import { cn } from '@repo/ui/cn';
import { ScrollArea, ScrollBar } from '@repo/ui/scroll-area';

import * as React from 'react';

import { GLOBAL_MARKDOWN_COMPONENTS } from '@/constants/markdown';

import { ImagePreview } from '../image-preview';

export const getLandingPageMarkdownComponents = ({
  messageId,
  userId,
}: GetMarkdownComponentsParams): CustomMarkdownComponents => ({
  ...GLOBAL_MARKDOWN_COMPONENTS,
  p: ({ children, className, ...restProps }) => (
    <p {...restProps} className={cn(className, 'block text-body-md')}>
      {children}
    </p>
  ),

  table: ({ children, className, ...restProps }) => {
    /**
     * Calculates the maximum width for tables that can overflow the chat area.
     * 100% is the width being occupied by the chat area
     * The formula: 100% + ((viewport width - sidebar width - 100%) / 2) - padding
     *
     * This allows tables to:
     * 1. Take up 100% of the chat area width
     * 2. Overflow into the right margin space (half of remaining viewport width)
     * 3. Account for different sidebar states (expanded/collapsed)
     * 4. Subtract padding to align with chat area boundaries
     */
    return (
      <div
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
  tr: ({ children, className, ...restProps }) => (
    <tr
      {...restProps}
      className={cn(
        className,
        'last:[&_td]:last:rounded-br-xl last:[&_td]:border-b last:[&_td]:first:rounded-bl-xl'
      )}
    >
      {children}
    </tr>
  ),
  td: ({ children, className, ...restProps }) => (
    <td
      {...restProps}
      className={cn(
        className,
        'max-w-[152px] border-t border-l border-tertiary px-3 py-2 text-left align-top text-markdown-h6 font-medium last:border-r laptop:max-w-[204px] desktop:max-w-[248px]'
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
        'max-w-[152px] border-t border-l border-tertiary bg-surface-secondary px-3 py-2 text-left align-top text-markdown-h4 font-bold first:rounded-tl-xl last:rounded-tr-xl last:border-r laptop:max-w-[204px] desktop:max-w-[248px]'
      )}
    >
      {children}
    </th>
  ),
  img: ({ src }) => {
    const imageBaseUrl = clientEnv.NEXT_PUBLIC_AWS_BASE_SIGNED_URL.concat(
      '/',
      userId === '' ? clientEnv.NEXT_PUBLIC_DEFAULT_USER_ID : userId
    );

    const sourceUrl = src?.toString();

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
      <span className="text-body-md font-medium text-error-50">{children}</span>
    );
  },
  correct: ({ children }) => {
    return (
      <span className="text-body-md font-medium text-success-50">
        {children}
      </span>
    );
  },
});
