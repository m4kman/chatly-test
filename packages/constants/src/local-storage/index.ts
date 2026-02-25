export const LOCAL_STORAGE_KEYS = {
  GUEST_UPLOADED_FILES: 'guest-uploaded-files',
  TEMP_UPLOADED_FILES: 'temp-uploaded-files',
  PINNED_CHATS: 'pinned-chats',
  HAS_SEEN_ONBOARDING_MODAL: 'has-seen-image-gen-onboarding-modal',
  HAS_SEEN_IMAGE_GEN_ONBOARDING_MODAL: 'has-seen-image-gen-onboarding-modal',
  HAS_TRIGGERED_IMG_GEN_SPOTLIGHTING: 'hasTriggeredImgGenSpotlightingTemp',
  HAS_SEEN_IMAGE_GEN_TOOLTIP: 'has-seen-image-gen-tooltip',
  HAS_SEEN_MOBILE_APP_TOOLTIP: 'has-seen-mobile-app-tooltip',
  HAS_SEEN_MODE_SELECTION_TOOLTIP: 'has-seen-mode-selection-tooltip',
  SEARCH_ENGINE_TOUCHPOINT: 'search-engine-touchpoint',
  IMAGE_GEN_EDIT_IMAGE_IN_CHAT: 'image-gen-edit-image-in-chat',
  PROMOTION_BANNER_CLOSED: 'promotion-banner-closed',
  FEATURE_FEEDBACK_USAGE: 'feature-feedback-usage',
  ORGANIZATION_ID: 'organization_id', // Using underscore intentionally to maintain compatibility with microfrontend
  IMAGINE_TOUCHPOINT_CLOSED: 'imagine-touchpoint-closed',
  HAS_SEEN_SWITCH_TEAM_TOOLTIP: 'has-seen-switch-team-tooltip',
} as const;
