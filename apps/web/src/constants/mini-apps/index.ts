export enum MiniAppFormUIComponent {
  DROPDOWN_INPUT = 'mini-apps-input-components.dropdown-input',
  TEXT_AREA_INPUT = 'mini-apps-input-components.textarea-input',
  FORM_INPUTS_CONNECTOR = 'mini-apps-input-components.input-components-connector',
}

export enum MiniAppType {
  DEFAULT = 'default',
  CONVERSATIONAL = 'conversational',
  AI_DETECTION = 'ai-detection',
}

export enum MiniAppFormInputsConnectorConnectionType {
  TRANSLATION = 'translation',
}

export const MINI_APP_VIEW_MODE = {
  SHEET: 'sheet',
  PAGE: 'page',
  SIDE_PANEL: 'side-panel',
} as const;
