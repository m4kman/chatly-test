import type { FC } from 'react';
import { RefreshIcon } from '@repo/icons/refresh';
import { Button } from '@repo/ui/button';

import { ClearChatDialog } from './clear-chat-dialog';
import { useClearChatCta } from './use-clear-chat-cta';

export const ClearChatCTA: FC = () => {
  const {
    isClearChatDialogOpen,
    toggleClearChatDialog,
    isClearingChat,
    isGenerating,
    handleFlushChat,
  } = useClearChatCta();

  return (
    <div className="relative">
      <ClearChatDialog
        isDialogOpen={isClearChatDialogOpen}
        toggleDialog={toggleClearChatDialog}
        handleFlushChat={handleFlushChat}
        isClearingChat={isClearingChat}
      />
      <Button
        variant="outline"
        size="xs"
        className="z-10 gap-1.5 bg-primary [&>svg]:stroke-[1.5px]"
        shape="pill"
        onClick={toggleClearChatDialog}
        disabled={isGenerating || isClearingChat}
      >
        Clear Chat
        <RefreshIcon />
      </Button>
      <div className="bg-radial-primary pointer-events-none absolute -top-6 right-0 -z-10 h-20 w-48" />
    </div>
  );
};
