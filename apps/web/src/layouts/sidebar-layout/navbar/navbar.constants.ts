import { ABSOLUTE_ROUTES } from '@repo/constants/routes';

export const MODEL_SELECTION_ROUTES = [
  { route: ABSOLUTE_ROUTES.ROOT, exact: true },
  { route: ABSOLUTE_ROUTES.CHAT, exact: false },
  { route: ABSOLUTE_ROUTES.IMAGE, exact: false },
];

export const HISTORY_DISPLAY_ROUTES = [
  { route: ABSOLUTE_ROUTES.ROOT, exact: true },
  { route: ABSOLUTE_ROUTES.CHAT, exact: false },
  { route: ABSOLUTE_ROUTES.IMAGE, exact: false },
  { route: ABSOLUTE_ROUTES.SEARCH_ENGINE, exact: false },
  { route: ABSOLUTE_ROUTES.DOCS, exact: false },
];

export const HISTORY_OPTIONS_DISPLAY_ROUTES = [
  { route: ABSOLUTE_ROUTES.CHAT, exact: false },
  { route: ABSOLUTE_ROUTES.SEARCH_ENGINE, exact: false },
  { route: ABSOLUTE_ROUTES.IMAGE, exact: false },
  { route: ABSOLUTE_ROUTES.DOCS, exact: false },
];

export const NEW_CHAT_DISPLAY_ROUTES = [
  { route: ABSOLUTE_ROUTES.CHAT, exact: false },
  { route: ABSOLUTE_ROUTES.SEARCH_ENGINE, exact: false },
  { route: ABSOLUTE_ROUTES.IMAGE, exact: false },
  { route: ABSOLUTE_ROUTES.DOCS, exact: false },
];

export const NAVBAR_BORDER_ROUTES = [
  { route: ABSOLUTE_ROUTES.IMAGE, exact: false },
  { route: ABSOLUTE_ROUTES.DOCS, exact: false },
];

export const FEEDBACK_DISPLAY_ROUTES = [
  { route: ABSOLUTE_ROUTES.SUPPORT, exact: true },
];
