import type { FC } from 'react';
import { CopyIcon } from '@repo/icons/copy';
import { Button } from '@repo/ui/button';

import { useCallback } from 'react';
import { useCopyToClipboard } from 'usehooks-ts';
import { toast } from '@/components/toast';

interface CopyToClipboardButtonProps {
  generatingResponse: boolean;
  correctedResponse: string;
}
export const CopyToClipboardButton: FC<CopyToClipboardButtonProps> = ({
  generatingResponse,
  correctedResponse,
}) => {
  const [, copyToClipboard] = useCopyToClipboard();

  const handleCopyToClipboard = useCallback(() => {
    copyToClipboard(correctedResponse);
    toast.success('Copied to clipboard');
  }, [correctedResponse, copyToClipboard]);

  return (
    <Button
      variant="secondary"
      size="md"
      shape="pill"
      type="button"
      onClick={handleCopyToClipboard}
      disabled={generatingResponse}
    >
      <CopyIcon className="size-5" />
      <span className="hidden tablet:block">Copy</span>
    </Button>
  );
};
