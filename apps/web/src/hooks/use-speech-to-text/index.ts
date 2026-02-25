import type { Editor } from '@tiptap/react';
import type { STTState } from './use-speech-to-text.types';

import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from '@/components/toast';

import { transcribeSpeech } from '@/services/speech-to-text';

interface UseSpeechToTextParams {
  editor: Editor | null;
}

export const useSpeechToText = ({ editor }: UseSpeechToTextParams) => {
  const [state, setState] = useState<STTState>({
    isRecording: false,
    isProcessing: false,
    time: 0,
  });
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const isCancelledRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startRecording = useCallback(async () => {
    isCancelledRef.current = false;

    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.onstop = null;
      mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
      mediaRecorderRef.current = null;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : 'audio/mp4';
      const mediaRecorder = new MediaRecorder(stream, { mimeType });

      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.start();

      setState({
        isRecording: true,
        isProcessing: false,
        time: 0,
      });

      intervalRef.current = setInterval(() => {
        setState((prev) => ({ ...prev, time: prev.time + 1 }));
      }, 1000);
    } catch {
      toast.error('Enable Microphone Access');
      setState({
        isProcessing: false,
        isRecording: false,
        time: 0,
      });
    }
  }, []);

  const stopRecording = useCallback(() => {
    const recorder = mediaRecorderRef.current;
    if (!recorder || recorder.state !== 'recording') return;

    setState((s) => ({ ...s, isRecording: false, isProcessing: true }));

    recorder.onstop = async () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      if (isCancelledRef.current) {
        audioChunksRef.current = [];
        setState({
          isRecording: false,
          isProcessing: false,
          time: 0,
        });
        return;
      }

      try {
        const blob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType,
        });
        recorder.stream.getTracks().forEach((t) => t.stop());

        const { text } = await transcribeSpeech(blob);

        if (editor) {
          editor.commands.insertContent(text.trim());
          editor.commands.focus();
        }

        setState({
          isRecording: false,
          isProcessing: false,
          time: 0,
        });
      } catch {
        setState({
          isRecording: false,
          isProcessing: false,
          time: 0,
        });
      }
    };

    recorder.stop();
  }, [editor]);

  const cancelRecording = useCallback(() => {
    isCancelledRef.current = true;

    const recorder = mediaRecorderRef.current;
    if (recorder) recorder.stop();

    recorder?.stream.getTracks().forEach((t) => t.stop());

    audioChunksRef.current = [];

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setState({
      isRecording: false,
      isProcessing: false,
      time: 0,
    });
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      mediaRecorderRef.current?.stream.getTracks().forEach((t) => t.stop());
    };
  }, []);

  return {
    ...state,
    startRecording,
    stopRecording,
    cancelRecording,
  };
};
