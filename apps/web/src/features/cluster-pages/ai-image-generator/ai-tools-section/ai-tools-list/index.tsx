'use client';

import type { FC } from 'react';
import type { AiToolCard } from '@/types/strapi/cluster-pages/cluster-page-components';

import { Button } from '@repo/ui/button';
import { HorizontalScrollShadowWrapper } from '@/components/horizontal-scroll-shadow-wrapper';

import { ToolCard } from './tool-card';
import { useAiToolsList } from './use-ai-tools-list';

interface AiToolsListProps {
  tools: AiToolCard[];
}

export const AiToolsList: FC<AiToolsListProps> = ({ tools }) => {
  const { truncatedTools, handleShowMore, showLoadMoreButton } =
    useAiToolsList(tools);

  if (!truncatedTools || truncatedTools.length === 0) {
    return null;
  }

  return (
    <HorizontalScrollShadowWrapper hideScrollBar>
      <div className="mx-auto flex w-fit flex-col items-center justify-start gap-4 pb-2 desktop-sm:flex-row">
        {truncatedTools.map((tool) => (
          <ToolCard key={tool.id} {...tool} />
        ))}
      </div>
      {showLoadMoreButton && (
        <Button
          variant="primary"
          size="lg"
          shape="pill"
          onClick={handleShowMore}
          className="mx-auto mt-6 block desktop-sm:hidden"
        >
          Load More
        </Button>
      )}
    </HorizontalScrollShadowWrapper>
  );
};
