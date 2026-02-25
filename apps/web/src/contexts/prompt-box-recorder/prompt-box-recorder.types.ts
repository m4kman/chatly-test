export interface PromptBoxRecorderContextState {
  isRecording: boolean;
  isProcessing: boolean;
  time: number;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  cancelRecording: () => void;
}
