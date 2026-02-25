import type { FC } from 'react';
import { Button } from '@repo/ui/button';
import { useIsMounted } from 'usehooks-ts';

import { useIsTablet } from '@/hooks/media-query';

interface LoadMoreButtonProps {
  buttonText: string;
  handleLoadMore: () => void;
}

export const LoadMoreButton: FC<LoadMoreButtonProps> = ({
  buttonText,
  handleLoadMore,
}) => {
  const isTablet = useIsTablet();
  const isMounted = useIsMounted();

  const size = isMounted() && isTablet ? 'xl' : 'lg';

  return (
    <Button shape="pill" size={size} onClick={handleLoadMore}>
      {buttonText}
    </Button>
  );
};
