import type {FaqSection, FooterSection, SubscriptionSection, TestimonialsSection} from '../cluster-pages/cluster-page-components';

import type {Icon, Image, Video} from '../cluster-pages/utility-types';
import type {MiniAppFormInputsConnectorConnectionType, MiniAppFormUIComponent, MiniAppType} from '@/constants/mini-apps';

export interface MiniAppGenerationStep {
  id: number;
  title: string;
  description: string;
  image: Image;
  video?: Video;
}

export interface MiniAppGenerationStepsSection {
  id: number;
  title: string;
  generationSteps: MiniAppGenerationStep[];
}

export interface MiniAppTabItem {
  id: number;
  title: string;
  description: string;
  ctaButtonText: string;
  ctaButtonUrl: string;
  tabTitle: string;
  image: Image;
}

export interface MiniAppTabsSection {
  id: number;
  title: string;
  subtitle: string;
  tabItems: MiniAppTabItem[];
}

export interface MiniAppZFoldItem {
  id: number;
  title: string;
  description: string;
  image: Image;
  buttonText: string;
  buttonUrl: string;
}

export interface MiniAppZFoldSection {
  id: number;
  zFoldItems: MiniAppZFoldItem[];
}

export interface MiniAppsSEOContent {
  appGenerationStepsSection: MiniAppGenerationStepsSection;
  appTabsSection: MiniAppTabsSection;
  appZFoldSection: MiniAppZFoldSection;
  appSubscriptionSection: SubscriptionSection;
  appTestimonialsSection: TestimonialsSection;
  appFaqsSection: FaqSection;
  appFooterSection: FooterSection;
  category: MiniAppCategory;
}

export interface MiniAppCategory {
  id: number;
  label: string;
  value: string;
  priority: number;
  trigger?: string;
  variant?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface MiniAppMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
}

export interface MiniAppDropdownInput {
  id: number;
  __component: MiniAppFormUIComponent.DROPDOWN_INPUT;
  name: string;
  label: string;
  placeholder: string;
  options: string[];
  defaultValue: string;
  colSpan: number;
  linkedWith: string;
}

export interface MiniAppTextAreaInput {
  id: number;
  __component: MiniAppFormUIComponent.TEXT_AREA_INPUT;
  name: string;
  label: string;
  placeholder: string;
  colSpan: number;
  rows: number;
  cols: number;
  wrap: 'soft' | 'hard';
  maxLength: number;
  minLength: number;
  defaultValue: string;
}

export interface MiniAppFormInputsConnector {
  id: number;
  __component: MiniAppFormUIComponent.FORM_INPUTS_CONNECTOR;
  firstConnectionInputName: string;
  secondConnectionInputName: string;
  connectionType: MiniAppFormInputsConnectorConnectionType;
  colSpan: number;
}

export type MiniAppFormFieldType =
  | MiniAppDropdownInput
  | MiniAppTextAreaInput
  | MiniAppFormInputsConnector;

export type MiniAppFormUIConfig = MiniAppFormFieldType[];

export interface MiniAppCoreInfo {
  id: number;
  documentId: string;
  slug: string;
  appName: string;
  appDescription: string;
  appMetaData: MiniAppMetadata;
  appIcon: Icon;
  shouldListOnDashboard: boolean;
  appType: MiniAppType;
  systemPrompt: string;
  outputActionButtonText: string;
  outputSectionLabel: string;
  outputPlaceholderText: string;
  model: string;
}

export interface MiniAppTemplate extends MiniAppsSEOContent, MiniAppCoreInfo {
  formUIConfig: MiniAppFormUIConfig;
}
