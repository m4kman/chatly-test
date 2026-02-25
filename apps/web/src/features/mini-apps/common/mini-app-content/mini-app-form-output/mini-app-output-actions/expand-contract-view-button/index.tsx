import type { FC } from 'react';

import { FullViewIcon } from '@repo/icons/full-view-icon';
import { SmallViewIcon } from '@repo/icons/small-view-icon';
import { Button } from '@repo/ui/button';

interface ExpandContractViewButtonProps {
  onClickExpandContractButton: () => void;
  generatingResponse: boolean;
  isDefaultView: boolean;
}

export const ExpandContractViewButton: FC<ExpandContractViewButtonProps> = ({
  onClickExpandContractButton,
  generatingResponse,
  isDefaultView,
}) => {
  return (
    <Button
      variant="icon-outline"
      size="icon-md"
      shape="pill"
      onClick={onClickExpandContractButton}
      type="button"
      disabled={generatingResponse}
    >
      {isDefaultView ? (
        <FullViewIcon className="size-5" />
      ) : (
        <SmallViewIcon className="size-5" />
      )}
    </Button>
  );
};
