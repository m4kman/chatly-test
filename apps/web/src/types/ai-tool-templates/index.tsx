import type { BreadcrumbItem } from '../strapi/cluster-pages/cluster-page-components';
import type { Image } from '../strapi/cluster-pages/utility-types';

interface ParaphraserTemplateProps {
  title: string;
  subtitle: string;
  systemPrompt: string;
  bgImage: Image;
  suggestionsText: string[];
  inputLength: number;
  outputLength: [number, number];
  languages: string[];
  modes: string[];
  tones: string[];
  buttonText: string;
  outputPlaceholderText: string;
  breadcrumbs: {
    breadcrumbItem: BreadcrumbItem[];
  };
}

export type AiToolTemplateProps = Partial<ParaphraserTemplateProps>;
