import { clientEnv } from '@repo/env/client';

const ROOT = '/';

const LANDING_PAGE = 'ai-agent';

const AI_CHAT = 'ai-chat';
const AI_SEARCH_ENGINE = 'ai-search-engine';
const AI_IMAGE_GENERATOR = 'ai-image-generator';
const AI_DOCUMENT_GENERATOR = 'ai-document-generator';

const AI_MODELS = 'models';

const BLOG = 'blog';

const NEWS = 'news';

// favicon path
const FAVICON_ICO = 'favicon.ico';
const FAVICON = 'favicon.png';
const FAVICON_DARK = 'favicon-dark.png';
const FAVICON_LIGHT = 'favicon-light.png';

// auth routes
const AUTH = 'auth';

// chat routes
const CHAT = 'chat';

// image generaton
const IMAGE = 'image';

// search engine
const SEARCH_ENGINE = 'search-engine';

// ai docs
const DOCS = 'docs';

// history page
const HISTORY = 'history';

// Subscription
const SUBSCRIPTION = '/?openGlobalModal=subscriptionPopup';
const SUBSCRIPTION_PAGE = 'subscription';
const SWITCH_PLAN = 'switch-plan';

// Success
const SUBSCRIPTION_SUCCESS = 'subscription-success';

// Stripe Redirect
const STRIPE_REDIRECT = 'stripe-redirect';

// Support
export const SUPPORT = 'support';

const TERMS_AND_SERVICES = 'terms-and-service';
const PRIVACY_POLICY = 'privacy-policy';
const REFUND_POLICY = 'refund-policy';

// Mini Apps
const MINI_APPS = 'apps';

// AI Tools
const AI_TOOLS = 'ai-tools';

// orgs
const ACCEPT_INVITE = 'join';

const TEAM_SETTINGS = `settings`;

export const ABSOLUTE_ROUTES = {
  ROOT,

  // auth
  AUTH: `${ROOT}${AUTH}`,

  // chat
  CHAT: `${ROOT}${CHAT}`,

  // image generation
  IMAGE: `${ROOT}${IMAGE}`,

  // search engine
  SEARCH_ENGINE: `${ROOT}${SEARCH_ENGINE}`,

  // subscription
  SUBSCRIPTION: `${ROOT}${SUBSCRIPTION}`,
  SWITCH_PLAN: `${ROOT}${SUBSCRIPTION_PAGE}/${SWITCH_PLAN}`,

  // Success
  SUBSCRIPTION_SUCCESS: `${ROOT}${SUBSCRIPTION_SUCCESS}`,

  // stripe-redirect
  STRIPE_REDIRECT: `${ROOT}${STRIPE_REDIRECT}`,

  // support
  SUPPORT: `${ROOT}${SUPPORT}`,

  // Landing Page
  LANDING_PAGE: `${ROOT}${LANDING_PAGE}`,

  HISTORY_PAGE: `${ROOT}${HISTORY}`,

  // Strapi Page
  AI_CHAT: `${ROOT}${AI_CHAT}`,
  AI_MODELS: `${ROOT}${AI_MODELS}`,
  BLOG: `${ROOT}${BLOG}`,
  NEWS: `${ROOT}${NEWS}`,
  AI_TOOLS: `${ROOT}${AI_TOOLS}`,
  DOCS: `${ROOT}${DOCS}`,
  AI_SEARCH_ENGINE: `${ROOT}${AI_SEARCH_ENGINE}`,
  AI_IMAGE_GENERATOR: `${ROOT}${AI_IMAGE_GENERATOR}`,
  AI_DOCUMENT_GENERATOR: `${ROOT}${AI_DOCUMENT_GENERATOR}`,
  // favicon
  FAVICON_ICO: `${ROOT}${FAVICON_ICO}`,
  FAVICON: `${ROOT}${FAVICON}`,
  FAVICON_DARK: `${ROOT}${FAVICON_DARK}`,
  FAVICON_LIGHT: `${ROOT}${FAVICON_LIGHT}`,

  // Policy Pages
  TERMS_AND_SERVICES: `${ROOT}${TERMS_AND_SERVICES}`,
  PRIVACY_POLICY: `${ROOT}${PRIVACY_POLICY}`,
  REFUND_POLICY: `${ROOT}${REFUND_POLICY}`,

  // Mini Apps
  MINI_APPS: `${ROOT}${MINI_APPS}`,

  // orgs
  ACCEPT_INVITE: `${ROOT}${ACCEPT_INVITE}`,
  TEAM_SETTINGS: `${ROOT}${TEAM_SETTINGS}`,
};

export const UNPROTECTED_ROUTES = new Set([
  ABSOLUTE_ROUTES.AUTH,
  ABSOLUTE_ROUTES.ROOT,
  ABSOLUTE_ROUTES.LANDING_PAGE,
  ABSOLUTE_ROUTES.SUPPORT,
  ABSOLUTE_ROUTES.SUBSCRIPTION,
  ABSOLUTE_ROUTES.CHAT,
  ABSOLUTE_ROUTES.IMAGE,
  ABSOLUTE_ROUTES.SEARCH_ENGINE,
  ABSOLUTE_ROUTES.DOCS,
]);

export const UNPROTECTED_DYNAMIC_ROUTES = [
  ABSOLUTE_ROUTES.AI_MODELS,
  ABSOLUTE_ROUTES.BLOG,
  ABSOLUTE_ROUTES.NEWS,
  ABSOLUTE_ROUTES.MINI_APPS,
];

export const SEO_LANDING_PAGES = [
  ABSOLUTE_ROUTES.AI_MODELS,
  ABSOLUTE_ROUTES.AI_CHAT,
  ABSOLUTE_ROUTES.BLOG,
  ABSOLUTE_ROUTES.NEWS,
  ABSOLUTE_ROUTES.AI_TOOLS,
  ABSOLUTE_ROUTES.AI_DOCUMENT_GENERATOR,
  ABSOLUTE_ROUTES.AI_IMAGE_GENERATOR,
];

export const AUTHENTICATED_UNALLOWED_ROUTES = new Set([ABSOLUTE_ROUTES.AUTH]);

export const AUTHENTICATED_UNALLOWED_DYNAMIC_ROUTES = [
  ABSOLUTE_ROUTES.AI_MODELS,
];

export const RELATIVE_ROUTES = {
  TERMS_AND_SERVICES,
  PRIVACY_POLICY,
  REFUND_POLICY,
};

export const MAIN_APP_ROUTES = [
  ABSOLUTE_ROUTES.CHAT,
  ABSOLUTE_ROUTES.IMAGE,
  ABSOLUTE_ROUTES.SEARCH_ENGINE,
  ABSOLUTE_ROUTES.SUPPORT,
  ABSOLUTE_ROUTES.DOCS,
  ABSOLUTE_ROUTES.MINI_APPS,
];

export const NOFOLLOW_ROUTES = [
  ABSOLUTE_ROUTES.IMAGE,
  ABSOLUTE_ROUTES.SEARCH_ENGINE,
  ABSOLUTE_ROUTES.SUPPORT,
  ABSOLUTE_ROUTES.DOCS,
] as const;

export const PAGES_WITH_SLUGS_ROUTES = [
  ABSOLUTE_ROUTES.BLOG,
  ABSOLUTE_ROUTES.NEWS,
  ABSOLUTE_ROUTES.AI_DOCUMENT_GENERATOR,
  ABSOLUTE_ROUTES.AI_MODELS,
];

export const IMAGINE_ROUTES = {
  ROOT: clientEnv.NEXT_PUBLIC_IMAGINE_BASE_URL,
};
