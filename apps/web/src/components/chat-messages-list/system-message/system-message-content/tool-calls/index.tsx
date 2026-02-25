'use client';

import type { FC } from 'react';
import type { SystemMessageContent } from '@/types/chat';
import { DocumentIcon } from '@repo/icons/document-icon';
import { GlobeIcon } from '@repo/icons/globe-icon';
import { LayoutTextIcon } from '@repo/icons/layout-text-icon';
import { LinkIcon } from '@repo/icons/link-icon';
import { LoaderIcon } from '@repo/icons/loader';

import { StarsIcon } from '@repo/icons/stars';
import { SystemMessageTypeEnum } from '@/types/chat';

import { GenericDocsTrigger } from '../generic-docs-trigger';
import { GenericTrigger } from '../generic-trigger';
import { ImageGenerationTriggers } from '../image-generation-triggers';
import { RagTriggers } from '../rag-triggers';
import { WebScrapperTriggers } from '../web-scrapper-triggers';
import { WebSearchTriggers } from '../web-search-triggers';

import { useToolCalls } from './use-tool-calls';

interface ChatToolCallsProps {
  content: SystemMessageContent;
  currentToolName: string | null;
  /**
   * Minimum time in seconds that each tool trigger should be visible.
   * If not provided, tools switch immediately when a new one arrives.
   * If provided, the current tool will stay visible for at least this duration
   * before switching to the next tool.
   */
  minDisplayTime?: number;
}

export const ChatToolCalls: FC<ChatToolCallsProps> = ({
  content,
  currentToolName,
  minDisplayTime,
}) => {
  const { toolToDisplay, allTools } = useToolCalls({
    content,
    currentToolName,
    minDisplayTime,
  });

  if (!toolToDisplay) {
    return <GenericTrigger />;
  }

  const { tool, toolContent } = toolToDisplay;

  switch (tool) {
    case allTools.webSearch:
    case allTools.docsWebSearch:
      return (
        <WebSearchTriggers
          key={tool}
          content={toolContent}
          searchResults={content[SystemMessageTypeEnum.TOOL_RESULT].web_results}
        />
      );
    case allTools.structure:
      return (
        <GenericDocsTrigger
          key={tool}
          content={toolContent}
          items={content[SystemMessageTypeEnum.TOOL_RESULT].structure || []}
          primaryIcon={<LayoutTextIcon className="size-4 shrink-0 stroke-2" />}
          secondaryIcon={
            <LoaderIcon className="mt-1 size-4 shrink-0 animate-spin" />
          }
        />
      );
    case allTools.plan:
      return (
        <GenericDocsTrigger
          key={tool}
          content={toolContent}
          items={content[SystemMessageTypeEnum.TOOL_RESULT].plan || []}
          primaryIcon={<StarsIcon className="size-4 shrink-0 stroke-2" />}
          secondaryIcon={
            <LoaderIcon className="mt-1 size-4 shrink-0 animate-spin" />
          }
        />
      );
    case allTools.docsScrapper:
      return (
        <GenericDocsTrigger
          key={tool}
          content={toolContent}
          items={content[SystemMessageTypeEnum.TOOL_RESULT].docsScrapper || []}
          primaryIcon={<LinkIcon className="size-4 shrink-0 stroke-2" />}
          secondaryIcon={<GlobeIcon className="mt-1 size-4 shrink-0" />}
          analyzingText="Analyzing"
        />
      );
    case allTools.docsRag:
      return (
        <GenericDocsTrigger
          key={tool}
          content={toolContent}
          items={content[SystemMessageTypeEnum.TOOL_RESULT].docsRag || []}
          primaryIcon={<DocumentIcon className="size-4 shrink-0 stroke-2" />}
          secondaryIcon={
            <LoaderIcon className="mt-1 size-4 shrink-0 animate-spin" />
          }
          analyzingText="Analyzing"
        />
      );
    case allTools.imageGeneration:
      return <ImageGenerationTriggers key={tool} />;

    case allTools.rag:
      return <RagTriggers key={tool} content={toolContent} />;
    case allTools.webScrapper:
      return <WebScrapperTriggers key={tool} content={toolContent} />;

    default:
      return <GenericTrigger key="generic" />;
  }
};
