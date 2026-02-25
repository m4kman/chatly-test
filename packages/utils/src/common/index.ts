export const sleepUntil = async (
  condition: () => boolean,
  intervalTime: number
): Promise<void> => {
  return new Promise((resolve) => {
    const interval = setInterval(() => {
      if (condition()) {
        clearInterval(interval);
        resolve();
      }
    }, intervalTime);
  });
};
