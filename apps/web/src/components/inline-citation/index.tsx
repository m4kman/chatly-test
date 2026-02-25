'use client';

import type { ReactNode } from 'react';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';
import { createContext, use, useMemo } from 'react';

import { useParseDomain } from '@/hooks/use-parse-domain';
import { getCitationFavicon } from '@/utils/chat';

import { HoverCard, HoverCardContent, HoverCardTrigger } from '../hover-card';

const InlineCitationContext = createContext<{
  href: string;
  domain: string;
} | null>(null);

const useInlineCitationContext = () => {
  const ctx = use(InlineCitationContext);
  if (!ctx)
    throw new Error('InlineCitation.* must be used inside <InlineCitation>');
  return ctx;
};

export interface InlineCitationProps {
  href: string;
  children: ReactNode;
}

export const InlineCitation = ({ href, children }: InlineCitationProps) => {
  const domain = useParseDomain(href);

  const value = useMemo(() => ({ href, domain }), [href, domain]);

  return (
    <InlineCitationContext value={value}>
      <HoverCard openDelay={150} closeDelay={0}>
        {children}
      </HoverCard>
    </InlineCitationContext>
  );
};

export interface InlineCitationTriggerProps {
  label?: string | number;
  showFavicon?: boolean;
  className?: string;
}

export const InlineCitationTrigger = ({
  label,
  showFavicon = false,
  className,
}: InlineCitationTriggerProps) => {
  const { href, domain } = useInlineCitationContext();
  const labelToShow = label ?? domain;

  return (
    <HoverCardTrigger asChild>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'ml-0.5 inline-flex h-5 max-w-32 items-center gap-1 overflow-hidden rounded-full border border-primary bg-surface px-1 py-0.5 align-middle text-secondary no-underline transition-colors duration-150 hover:bg-surface-elevated hover:text-primary',
          {
            'pr-1.5 pl-1': showFavicon,
          },
          className
        )}
      >
        {showFavicon && (
          <Image
            src={getCitationFavicon(href)}
            alt="favicon"
            width={14}
            height={14}
            className="size-3.5 rounded-full border-[0.75px] border-primary"
          />
        )}
        <span className="truncate text-center text-label-xs font-normal capitalize tabular-nums">
          {labelToShow}
        </span>
      </a>
    </HoverCardTrigger>
  );
};

export interface InlineCitationContentProps {
  title: string;
  description?: string;
  className?: string;
}

export const InlineCitationContent = ({
  title,
  description,
  className,
}: InlineCitationContentProps) => {
  const { href, domain } = useInlineCitationContext();

  if (!description) return null;

  return (
    <HoverCardContent className={cn('w-[293px]', className)}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full flex-col gap-2"
      >
        <div className="flex items-center gap-1">
          <Image
            src={getCitationFavicon(href)}
            alt="favicon"
            className="size-4 rounded-full"
            width={16}
            height={16}
            loading="eager"
            priority
          />
          <div className="truncate text-label-sm text-secondary capitalize">
            {domain}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="line-clamp-2 text-body-sm font-medium text-primary">
            {title}
          </div>
          <div className="line-clamp-3 text-body-xs text-secondary">
            {description}
          </div>
        </div>
      </a>
    </HoverCardContent>
  );
};
