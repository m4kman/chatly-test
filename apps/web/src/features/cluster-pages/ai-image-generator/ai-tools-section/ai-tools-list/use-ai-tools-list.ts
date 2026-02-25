import type { AiToolCard } from '@/types/strapi/cluster-pages/cluster-page-components';
import { useMemo, useState } from 'react';

import { useIsClient } from 'usehooks-ts';
import { useIsDesktopSmall } from '@/hooks/media-query';

const TOOLS_PER_PAGE = 3;

export const useAiToolsList = (tools: AiToolCard[]) => {
  const [shouldShowAllTools, setShouldShowAllTools] = useState(false);
  const isDesktopSmall = useIsDesktopSmall();
  const isClient = useIsClient();

  const handleShowMore = () => {
    setShouldShowAllTools((prev) => !prev);
  };

  const shouldShowAll = useMemo(
    () => shouldShowAllTools || (isClient && isDesktopSmall),
    [shouldShowAllTools, isClient, isDesktopSmall]
  );

  return {
    truncatedTools: shouldShowAll ? tools : tools.slice(0, TOOLS_PER_PAGE),
    showLoadMoreButton: !shouldShowAllTools && tools.length > TOOLS_PER_PAGE,
    handleShowMore,
  };
};
