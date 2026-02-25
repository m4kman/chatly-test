import type { FC } from 'react';

import {
  InlineCitation,
  InlineCitationContent,
  InlineCitationTrigger,
} from '@/components/inline-citation';

import { useCitation } from './use-citation';

interface CitationProps {
  href: string;
  title: string;
  messageId: string;
}

export const Citation: FC<CitationProps> = ({ href, title, messageId }) => {
  const { content } = useCitation({ messageId, href });
  return (
    <InlineCitation href={href}>
      <InlineCitationTrigger showFavicon />
      <InlineCitationContent title={title} description={content} />
    </InlineCitation>
  );
};
