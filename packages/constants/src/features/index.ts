export enum FeatureList {
  AI_CHAT = 'aiChat',
  IMAGE_GENERATION = 'imageGeneration',
  AI_DOCS = 'aiDocs',
}

// Features that are not directly related to main features of app
export enum ExtraFeaturesList {
  MINI_APPS = 'miniApps',
}

export const DEFAULT_FEATURE_LIMITS = {
  [FeatureList.AI_CHAT]: 0,
  [FeatureList.IMAGE_GENERATION]: 0,
  [FeatureList.AI_DOCS]: 0,
};

export const FEATURE_FLAGS = {
  CHATBASE: 'chatbase',
};
