export const waitForTransitions = async (
  element: HTMLElement
): Promise<void> => {
  const animations = element
    .getAnimations()
    .filter((animation) => animation.playState === 'running');

  if (animations.length > 0) {
    await Promise.all(animations.map((animation) => animation.finished));
  }
};
