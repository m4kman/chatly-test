import type { AiChatAPIResponse } from './ai-chat';

import type { AiDocumentGeneratorPageAPIResponse } from './ai-document-generator';
import type { AiImageGeneratorPageAPIResponse } from './ai-image-generation';
import type { AiModelsAPIResponse } from './ai-models';
import type { AiToolsAPIResponse } from './ai-tools';
import type { BlogHomeAPIResponse } from './blog-home';
import type { InfoSection } from './cluster-page-components';
import type { IgModelsAPIResponse } from './ig-models';
import type { LandingPageAPIResponse } from './landing-page';
import type { ModelsPageAPIResponse } from './models-page';
import type { AiToolTemplateProps } from '@/types/ai-tool-templates';

export interface ClusterPagesAPIResponse<T> extends AiToolTemplateProps {
  id: number;
  documentId: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: null;
  locale: null;
  templateName: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl?: string;
  template: T[];
  infoSection: InfoSection;
  toolType: string;
}

export interface Templates {
  'landing-page': LandingPageAPIResponse;
  'ai-models': AiModelsAPIResponse;
  'ig-models': IgModelsAPIResponse;
  'models-page': ModelsPageAPIResponse;
  'ai-chat': AiChatAPIResponse;
  blog: BlogHomeAPIResponse;
  'ai-tools': AiToolsAPIResponse;
  'image-generation-page': AiImageGeneratorPageAPIResponse;
  'ai-docs': AiDocumentGeneratorPageAPIResponse;
  'ai-docs-category-page': AiDocumentGeneratorPageAPIResponse;
}

export type AiChatPageTemplates =
  | AiChatAPIResponse
  | AiImageGeneratorPageAPIResponse
  | AiDocumentGeneratorPageAPIResponse;
