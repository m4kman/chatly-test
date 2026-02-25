'use client';

import type { FC } from 'react';

import type { CustomMarkdownComponents } from '../use-system-message.types';
import { CheckIcon } from '@repo/icons/check';
import { CopyIcon } from '@repo/icons/copy';
import { Button } from '@repo/ui/button';
import { MessageResponse } from '@/components/message';
import { useEmailBlock } from './use-email-block';

interface EmailBlockProps {
  content: string;
  markdownComponents: CustomMarkdownComponents;
}

export const EmailBlock: FC<EmailBlockProps> = ({
  content,
  markdownComponents,
}) => {
  const { parsedEmail, isCopied, handleCopy } = useEmailBlock({
    content,
  });

  return (
    <div
      className="flex w-full flex-col rounded-2xl border border-primary bg-surface-variant py-1.5 shadow-sm"
      translate="yes"
    >
      <div className="flex w-full items-center justify-between border-b border-primary px-6 py-3">
        <p className="text-label-md text-primary">Email</p>
        <Button
          size="icon-sm"
          variant="icon-ghost"
          onClick={handleCopy}
          shape="rect"
          aria-label="Copy email"
        >
          {isCopied ? (
            <CheckIcon className="size-4" />
          ) : (
            <CopyIcon className="size-4" />
          )}
        </Button>
      </div>
      <div className="flex w-full items-center justify-start gap-2 border-b border-primary px-6 py-3">
        <p className="text-label-lg font-semibold text-primary">Subject</p>
        <MessageResponse
          className="text-primary"
          components={markdownComponents}
        >
          {parsedEmail.subject}
        </MessageResponse>
      </div>

      {parsedEmail.body && (
        <div className="px-6 py-3">
          <MessageResponse
            className="text-primary"
            components={markdownComponents}
          >
            {parsedEmail.body}
          </MessageResponse>
        </div>
      )}
    </div>
  );
};
