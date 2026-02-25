import { SessionAction } from '@/contexts/ai-docs/docs-chat-context/docs-chat-context.constants';

export enum UtilityToolActions {
  BOLD = 'Bold',
  ITALIC = 'Italic',
  UNDERLINE = 'Underline',
  STRIKETHROUGH = 'Strike',
}

export const UTILITY_TOOLS_TRACK_MAP: Record<
  UtilityToolActions,
  SessionAction
> = {
  [UtilityToolActions.BOLD]: SessionAction.BOLD_USED,
  [UtilityToolActions.ITALIC]: SessionAction.ITALIC_USED,
  [UtilityToolActions.UNDERLINE]: SessionAction.UNDERLINE_USED,
  [UtilityToolActions.STRIKETHROUGH]: SessionAction.STRIKETHROUGH_USED,
};
