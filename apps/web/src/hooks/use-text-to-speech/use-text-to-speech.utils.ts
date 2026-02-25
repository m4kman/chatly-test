import type {
  GenerateStreamProps,
  StreamToSourceBufferProps,
  TTSServerErrorResponse,
} from './use-text-to-speech.types';
import { clientEnv } from '@repo/env/client';
import { getDefaultHeaders } from '@repo/utils/auth';

import removeMarkdown from 'remove-markdown';

export const generateSpeechStream = async ({
  text,
  controller,
}: GenerateStreamProps) => {
  const formData = new FormData();
  formData.append(
    'data',
    JSON.stringify({
      text,
    })
  );

  const url = `${clientEnv.NEXT_PUBLIC_APP_API_ENDPOINT}${clientEnv.NEXT_PUBLIC_TTS_API_PATH}/generate`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      ...getDefaultHeaders(),
    },
    body: formData,
    signal: controller.signal,
  });

  const contentType = response.headers.get('Content-Type') || '';
  if (contentType.includes('application/json')) {
    const data: TTSServerErrorResponse = await response.json();

    if (data.code === 400) {
      throw new Error(data.message);
    }

    throw new Error('Something went wrong.');
  }

  if (!response.ok || !response.body) {
    throw new Error('TTS request failed or streaming not supported');
  }

  return response.body.getReader();
};

export const cleanTextForTTS = (rawText: string): string => {
  let text = rawText;

  // Remove Markdown links [text](url)
  text = text.replace(/\[.*?\]\(.*?\)/g, '');

  text = removeMarkdown(text);

  // Replace dots in words with [dot] for TTS
  text = text.replace(/\b([a-z0-9]+)\.([a-z0-9]+)\b/gi, '$1[dot]$2');

  // Collapse multiple newlines/spaces
  text = text.replace(/\n{2,}/g, '\n').replace(/[ \t]{2,}/g, ' ');

  text = text.trim();

  return text;
};

export const readAllChunks = async (
  reader: ReadableStreamDefaultReader<Uint8Array>,
  signal: AbortSignal,
  chunks: Uint8Array[] = []
): Promise<Uint8Array[]> => {
  if (signal.aborted) return chunks;

  const { value, done } = await reader.read();
  if (done) return chunks;

  if (value) chunks.push(value);

  return readAllChunks(reader, signal, chunks);
};

export const streamToSourceBuffer = async ({
  reader,
  sourceBuffer,
  mediaSource,
  audio,
  signal,
  onFirstChunk,
}: StreamToSourceBufferProps): Promise<void> => {
  if (signal.aborted) {
    if (mediaSource.readyState === 'open') mediaSource.endOfStream();
    return;
  }

  const { done, value } = await reader.read();

  if (done) {
    if (mediaSource.readyState === 'open') mediaSource.endOfStream();
    return;
  }

  if (value) {
    await new Promise<void>((resolve, reject) => {
      sourceBuffer.appendBuffer(value);
      sourceBuffer.onupdateend = () => resolve();
      sourceBuffer.onerror = (event) =>
        reject(new Error('SourceBuffer error', { cause: event }));
    });

    onFirstChunk();
  }

  await streamToSourceBuffer({
    reader,
    sourceBuffer,
    mediaSource,
    audio,
    signal,
    onFirstChunk,
  });
};
