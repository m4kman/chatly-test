import type { FC } from 'react';

import type { ModelsPageContentProps } from '../models-page.types';

import { AIChatModelsContent } from './ai-chat-models';
import { ImageGenerationModelsContent } from './image-generation-models';

export const ModelsPageContent: FC<ModelsPageContentProps> = ({
  isImageGenerationModelPage,
  extractedSections,
  clusterPagesFooterBg,
}) => {
  if (isImageGenerationModelPage) {
    return (
      <ImageGenerationModelsContent extractedSections={extractedSections} />
    );
  }

  return (
    <AIChatModelsContent
      extractedSections={extractedSections}
      clusterPagesFooterBg={clusterPagesFooterBg}
    />
  );
};
