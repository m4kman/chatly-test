import { API_FEATURE_KEYS } from '@repo/constants/common';
import { clientEnv } from '@repo/env/client';

const BASE_API_URL = clientEnv.NEXT_PUBLIC_CHAT_API_PATH;
const FREE_CHAT_COMPLETION_PATH = clientEnv.NEXT_PUBLIC_FREE_CHAT_API_PATH;

const CHAT_COMPLETION_URL = new URL(
  `${clientEnv.NEXT_PUBLIC_APP_API_ENDPOINT}/agent/completions`
).href;

const FREE_CHAT_COMPLETION_URL = new URL(
  `${clientEnv.NEXT_PUBLIC_APP_API_ENDPOINT}${FREE_CHAT_COMPLETION_PATH}`
).href;

const CHAT_SYNC_URL = `${BASE_API_URL}/${API_FEATURE_KEYS.AI_CHAT}`;
const CHAT_DELETE_URL = `${BASE_API_URL}`;
const CHAT_SUMMARY_URL = `${BASE_API_URL}/summary`;
const CHAT_MEMORY_URL = `${BASE_API_URL}/memories`;

const MINI_APP_COMPLETION_URL = new URL(
  `${clientEnv.NEXT_PUBLIC_APP_API_ENDPOINT}/apps/completions`
).href;

export const CHAT_API_URLS = {
  CHAT_COMPLETION_URL,
  CHAT_SYNC_URL,
  CHAT_DELETE_URL,
  FREE_CHAT_COMPLETION_URL,
  CHAT_SUMMARY_URL,
  CHAT_MEMORY_URL,
} as const;

export const MINI_APP_API_URLS = {
  MINI_APP_COMPLETION_URL,
};
