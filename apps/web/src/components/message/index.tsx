'use client';

import type { ComponentProps, HTMLAttributes } from 'react';
import type { BundledTheme } from 'shiki';
import type { ThinkComponentProps } from '../think-component';
import type { UIMessage } from '@/types/chat';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@repo/ui/tooltip';
import { memo } from 'react';
import { Streamdown } from 'streamdown';

import { getDefaultStreamdownPlugins } from '@/utils/markdown';
import { ThinkComponent } from '../think-component';

const themes = ['github-light', 'github-dark'] as [BundledTheme, BundledTheme];

const defaultStreamdownRehypePlugins = getDefaultStreamdownPlugins();

export type MessageProps = HTMLAttributes<HTMLDivElement> & {
  from: UIMessage['role'];
};

export const Message = ({ className, from, ...props }: MessageProps) => (
  <div
    className={cn(
      'group flex w-full max-w-[80%] flex-col gap-2',
      from === 'user' ? 'is-user ml-auto justify-end' : 'is-assistant',
      className
    )}
    {...props}
  />
);

export type MessageContentProps = HTMLAttributes<HTMLDivElement>;

export const MessageContent = ({
  children,
  className,
  ...props
}: MessageContentProps) => (
  <div
    className={cn(
      'is-user:dark flex w-fit flex-col gap-2 overflow-hidden text-sm',
      'group-[.is-user]:bg-secondary group-[.is-user]:text-foreground group-[.is-user]:ml-auto group-[.is-user]:rounded-lg group-[.is-user]:px-4 group-[.is-user]:py-3',
      'group-[.is-assistant]:text-foreground',
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export type MessageActionsProps = ComponentProps<'div'>;

export const MessageActions = ({
  className,
  children,
  ...props
}: MessageActionsProps) => (
  <div className={cn('flex items-center gap-1', className)} {...props}>
    {children}
  </div>
);

export type MessageActionProps = ComponentProps<typeof Button> & {
  tooltip?: string;
  label?: string;
};

export const MessageAction = ({
  tooltip,
  children,
  label,
  variant = 'ghost',
  size = 'icon-sm',
  ...props
}: MessageActionProps) => {
  const button = (
    <Button size={size} type="button" variant={variant} {...props}>
      {children}
      <span className="sr-only">{label || tooltip}</span>
    </Button>
  );

  if (tooltip) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>{button}</TooltipTrigger>
          <TooltipContent>
            <p>{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return button;
};

export type MessageResponseProps = ComponentProps<typeof Streamdown>;

export const MessageResponse = memo(
  ({ className, ...props }: MessageResponseProps) => {
    return (
      <Streamdown
        rehypePlugins={defaultStreamdownRehypePlugins}
        className={cn('size-full space-y-0', className)}
        shikiTheme={themes}
        controls={{ mermaid: { fullscreen: false } }}
        {...props}
      />
    );
  },
  (prevProps, nextProps) => prevProps.children === nextProps.children
);

MessageResponse.displayName = 'MessageResponse';

export type ReasoningResponseProps = ComponentProps<typeof Streamdown> &
  ThinkComponentProps;

export const ReasoningResponse = memo(
  ({
    className,
    messageId,
    isReasoning,
    reasoningTime,
    ...props
  }: ReasoningResponseProps) => (
    <ThinkComponent
      messageId={messageId}
      isReasoning={isReasoning}
      reasoningTime={reasoningTime}
    >
      <Streamdown
        rehypePlugins={defaultStreamdownRehypePlugins}
        className={cn('size-full space-y-0 pt-0', className)}
        {...props}
      />
    </ThinkComponent>
  ),
  (prevProps, nextProps) => prevProps.children === nextProps.children
);

ReasoningResponse.displayName = 'ReasoningResponse';
