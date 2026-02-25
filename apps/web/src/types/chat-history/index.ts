import type { ApiFeatureKey } from '../chat';
import { API_FEATURE_KEYS } from '@repo/constants/common';

import { FeatureList } from '@repo/constants/features';

export interface Chat {
  chat_id: string;
  created_at: string;
  feature_id: keyof typeof FEATURE_ID_TO_FEATURE_LIST;
  pinned: boolean;
  summary: null | string;
  title: string;
  updated_at: string;
  thumbnail?: string;
  version: number;
}

export interface Counts {
  total: number;
  ai_chats: number;
  doc_chats: number;
  image_chats: number;
}

export const FEATURE_TO_COUNT_KEY = {
  [FeatureList.AI_CHAT]: 'ai_chats',
  [FeatureList.IMAGE_GENERATION]: 'image_chats',
  [FeatureList.AI_DOCS]: 'doc_chats',
} as const;

export const FEATURE_ID_TO_FEATURE_LIST: Record<number, FeatureList> = {
  100: FeatureList.AI_CHAT,
  101: FeatureList.IMAGE_GENERATION,
  102: FeatureList.AI_DOCS,
} as const;

export const FEATURE_TO_API_KEY: Record<FeatureList, ApiFeatureKey> = {
  [FeatureList.AI_CHAT]: API_FEATURE_KEYS.AI_CHAT,
  [FeatureList.IMAGE_GENERATION]: API_FEATURE_KEYS.IMAGE_CHAT,
  [FeatureList.AI_DOCS]: API_FEATURE_KEYS.DOC_CHAT,
};
