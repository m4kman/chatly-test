export interface GenerateSingleImageParams {
  chat_id: string;
  message_id: string;
  prompt: string;
  aspect_ratio: string;
  style_id: string;
  signal?: AbortSignal;
}

export interface MessagesMeta {
  [x: string]: Record<'image', string>;
}
