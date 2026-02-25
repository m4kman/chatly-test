export interface GenerateStreamProps {
  text: string;
  controller: AbortController;
}

export interface TTSServerErrorResponse {
  code: number;
  message: string;
}

export interface StreamToSourceBufferProps {
  reader: ReadableStreamDefaultReader<Uint8Array>;
  sourceBuffer: SourceBuffer;
  mediaSource: MediaSource;
  audio: HTMLAudioElement;
  signal: AbortSignal;
  onFirstChunk: () => void;
}
