/**
Converts a ReadableStreamDefaultReader into an async generator that yields
StreamPart objects.

@param reader
       Reader for the stream to read from.
@param isAborted
       Optional function that returns true if the request has been aborted.
       If the function returns true, the generator will stop reading the stream.
       If the function is not provided, the generator will not stop reading the stream.
 */

import type { CompletionsStreamedEvent } from './streams.types';

const SSE_STREAM_SEPARATOR = '\n\n';

export const readDataStream = async function* (
  reader: ReadableStreamDefaultReader<Uint8Array>,
  {
    isAborted,
  }: {
    isAborted?: () => boolean;
  } = {}
): AsyncGenerator<CompletionsStreamedEvent> {
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    // The request has been aborted, stop reading the stream.
    if (isAborted?.()) {
      await reader.cancel();
      break;
    }

    const { value, done } = await reader.read();
    if (done) {
      break;
    }

    buffer += decoder.decode(value, { stream: true });
    let newlineIndex = buffer.indexOf(SSE_STREAM_SEPARATOR);
    while (newlineIndex !== -1) {
      // While there's a complete event in the buffer
      const event = buffer.slice(0, newlineIndex);
      buffer = buffer.slice(newlineIndex + 2);
      const lines = event.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const jsonStr = line.substring(6);
          const parsedResponse: CompletionsStreamedEvent = JSON.parse(jsonStr);

          yield parsedResponse;
          break;
        }
      }
      newlineIndex = buffer.indexOf(SSE_STREAM_SEPARATOR);
    }
  }
};
