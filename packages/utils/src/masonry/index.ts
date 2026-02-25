const parseAspectRatio = (aspectRatio: string): [number, number] => {
  const [widthRatio, heightRatio] = aspectRatio.split(':').map(Number);
  return [widthRatio || 1, heightRatio || 1];
};

export const calculateItemDimensions = (
  itemWidth: number,
  aspectRatio: string
): { width: number; height: number } => {
  const [widthRatio, heightRatio] = parseAspectRatio(aspectRatio);
  const height = (itemWidth * heightRatio) / widthRatio;
  return { width: itemWidth, height };
};

export const findShortestLane = (laneHeights: number[]): number => {
  let shortestIndex = 0;
  let shortestHeight = laneHeights[0];

  for (let i = 1; i < laneHeights.length; i++) {
    if (laneHeights[i] < shortestHeight) {
      shortestHeight = laneHeights[i];
      shortestIndex = i;
    }
  }

  return shortestIndex;
};
