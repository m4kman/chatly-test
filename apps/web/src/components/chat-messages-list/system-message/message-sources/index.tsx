import type { FC } from 'react';
import type { MessageSourcesProps } from './use-message-sources.types';

import { Button } from '@repo/ui/button';
import { MessageSourceThumbnail } from './source-thumbnail';
import { useMessageSources } from './use-message-sources';

export const MessageSources: FC<MessageSourcesProps> = ({
  sources,
  messageId,
}) => {
  const { shouldShowSources, additionalSourcesCount, handleSourcesClick } =
    useMessageSources({
      sources,
      messageId,
    });

  if (!shouldShowSources) return null;

  return (
    <Button
      size="xs"
      variant="ghost"
      shape="pill"
      className="max-w-fit"
      onClick={handleSourcesClick}
    >
      {sources.length > 0 && (
        <div className="flex w-full items-center justify-start">
          {sources.slice(0, 3).map((cite) => (
            <MessageSourceThumbnail key={cite.url} src={cite.url} />
          ))}
        </div>
      )}
      {additionalSourcesCount > 0 && (
        <p className="text-label-sm whitespace-nowrap text-primary">
          +{additionalSourcesCount} Sources
        </p>
      )}
    </Button>
  );
};
