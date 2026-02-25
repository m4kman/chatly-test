export const FILE_UPLOAD_UNSUPPORTED =
  'This model will support file attachment soon. Please use another model to send your query.';

export const SERVICE_ERROR = {
  206: 'Partial success: some images failed to generate.',
  451: 'This request was blocked by our content policy. Please try a safer prompt.',
  402: 'Insufficient tokens. Upgrade your plan or purchase tokens via top-up',
  400: 'Invalid request. Check your inputs and try again.',
} as const;
