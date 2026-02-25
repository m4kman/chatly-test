import { useCallback, useEffect, useRef, useState } from 'react';
import { isIOS, isSafari } from 'react-device-detect';

import { toast } from '@/components/toast';

import { registerTTS, unregisterTTS } from './tts-manager';
import {
  cleanTextForTTS,
  generateSpeechStream,
  readAllChunks,
  streamToSourceBuffer,
} from './use-text-to-speech.utils';

interface UseTextToSpeechProps {
  content: string;
}

export const useTextToSpeech = ({ content }: UseTextToSpeechProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sourceBufferRef = useRef<SourceBuffer | null>(null);

  const stop = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
    }

    setIsPlaying(false);
    setIsLoading(false);
  }, []);

  const play = useCallback(async () => {
    if (!content) return;

    registerTTS(stop);
    setIsLoading(true);
    setIsPlaying(false);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const audio = new Audio();
    audioRef.current = audio;

    if (isSafari || isIOS) {
      audio.play().catch(() => {});
    }

    try {
      const reader = await generateSpeechStream({
        text: cleanTextForTTS(content),
        controller: abortControllerRef.current,
      });

      if (
        typeof MediaSource === 'undefined' ||
        !MediaSource.isTypeSupported('audio/mpeg')
      ) {
        const chunks = await readAllChunks(reader, controller.signal);

        if (controller.signal.aborted) return;

        audio.src = URL.createObjectURL(
          new Blob(chunks, { type: 'audio/mpeg' })
        );

        if (isSafari || isIOS) {
          audio.onloadedmetadata = () => {
            setIsLoading(false);
            setIsPlaying(true);
            audio.play().catch(() => {
              toast.error('Failed to play audio');
              stop();
            });
          };
        } else {
          audio.oncanplaythrough = () => {
            setIsLoading(false);
            setIsPlaying(true);
            audio.play().catch(() => {
              toast.error('Failed to play audio');
              stop();
            });
          };
        }

        audio.onended = () => setIsPlaying(false);
      } else {
        const mediaSource = new MediaSource();
        audio.src = URL.createObjectURL(mediaSource);

        mediaSource.addEventListener('sourceopen', async () => {
          try {
            if (!MediaSource.isTypeSupported('audio/mpeg')) {
              throw new Error('Audio not supported in this browser');
            }

            const sourceBuffer = mediaSource.addSourceBuffer('audio/mpeg');
            sourceBufferRef.current = sourceBuffer;

            let firstChunkPlayed = false;
            await streamToSourceBuffer({
              reader,
              sourceBuffer,
              mediaSource,
              audio,
              signal: controller.signal,
              onFirstChunk: () => {
                if (!firstChunkPlayed) {
                  firstChunkPlayed = true;
                  setIsLoading(false);
                  setIsPlaying(true);
                  audio.play().catch(() => {
                    toast.error('Failed to play audio');
                    stop();
                  });
                }
              },
            }).catch(() => {
              stop();
            });
          } catch (error: unknown) {
            stop();
            toast.error(
              error instanceof Error ? error.message : 'Something went wrong.'
            );
          }
        });

        audio.onended = () => setIsPlaying(false);
      }
    } catch (error) {
      stop();
      toast.error(
        error instanceof Error ? error.message : 'Something went wrong.'
      );
    }
  }, [content, stop]);

  useEffect(() => {
    return () => {
      unregisterTTS(stop);
      stop();
    };
  }, [stop]);

  return {
    isLoading,
    isPlaying,
    play,
    stop,
  };
};
