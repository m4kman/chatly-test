import { clientEnv } from '@repo/env/client';

import { ABSOLUTE_ROUTES } from '../routes';

export const COMMON_METADATA = {
  title: `Free AI Chat for Accurate and Deep Research | ${clientEnv.NEXT_PUBLIC_BRAND_NAME}`,
  description: `${clientEnv.NEXT_PUBLIC_BRAND_NAME} AI Chat offers human-like interaction through multiple AI models for better research and improved productivity through streamlined workflows and multimodal capabilities.`,
};

export const AI_CHAT_METADATA = {
  title: `AI Chat | ${clientEnv.NEXT_PUBLIC_BRAND_NAME}`,
  description: `${clientEnv.NEXT_PUBLIC_BRAND_NAME} AI Chat lets you chat with multiple AI chat models in one window. Write, research, brainstorm, and get answers instantly with no friction.`,
  alternates: {
    canonical: `${clientEnv.NEXT_PUBLIC_APP_URL}${ABSOLUTE_ROUTES.ROOT}`,
  },
};

export const AI_DOCS_METADATA = {
  title: `AI Docs by ${clientEnv.NEXT_PUBLIC_BRAND_NAME} | AI Document Generator with 100+ Templates`,
  description: `AI Docs by ${clientEnv.NEXT_PUBLIC_BRAND_NAME} is an AI document generator that lets you generate, refine, and format complete documents with AI, and export high-quality PDFs (100+ FREE templates).`,
  alternates: {
    canonical: `${clientEnv.NEXT_PUBLIC_APP_URL}${ABSOLUTE_ROUTES.DOCS}`,
  },
};

export const IMAGE_GEN_METADATA = {
  title: `Free AI Image Generator by ${clientEnv.NEXT_PUBLIC_BRAND_NAME} | Text to Image in Seconds `,
  description: `Generate high-quality visuals from text using ${clientEnv.NEXT_PUBLIC_BRAND_NAME}'s AI Image Generator. Produce cinematic, academic, and creative outputs with advanced models and optimized prompts.`,
  alternates: {
    canonical: `${clientEnv.NEXT_PUBLIC_APP_URL}${ABSOLUTE_ROUTES.IMAGE}`,
  },
};

export const MINI_APPS_METADATA = {
  title:
    'Chatly Apps | AI Tools for Writing, Research, Productivity, and Creation',
  description:
    'Explore Chatly Apps — a growing collection of focused AI tools for writing, research, translation, problem-solving, and everyday work. Built to be fast, practical, and easy to use.',
  alternates: {
    canonical: `${clientEnv.NEXT_PUBLIC_APP_URL}${ABSOLUTE_ROUTES.MINI_APPS}`,
  },
};

export const HISTORY_METADATA = {
  title: `History | Access Past Chats, Docs & Images in ${clientEnv.NEXT_PUBLIC_BRAND_NAME}`,
  description:
    'View and manage your complete AI chat history. Access past conversations, AI Docs, and image generation sessions in one organized workspace.',
  alternates: {
    canonical: `${clientEnv.NEXT_PUBLIC_APP_URL}${ABSOLUTE_ROUTES.HISTORY_PAGE}`,
  },
};

export const METADATA_SITE_NAME = {
  TWITTER_HANDLE: '@repohq',
  OPEN_GRAPH_SITE_NAME: 'chatlyai.app',
} as const;
