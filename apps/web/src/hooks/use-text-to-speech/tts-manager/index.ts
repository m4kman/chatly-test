let currentStop: (() => void) | null = null;

export const registerTTS = (stopFn: () => void) => {
  currentStop?.();
  currentStop = stopFn;
};

export const unregisterTTS = (stopFn: () => void) => {
  if (currentStop === stopFn) {
    currentStop = null;
  }
};
