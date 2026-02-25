/**
 * Converts a number to a 'K' notation (e.g., 10000 -> '10k').
 * @param value - The number to be converted.
 * @returns The formatted string in 'K' notation.
 */
export const formatToKNotation = (value: number): string => {
  return `${Math.floor(value / 1000)}K`;
};

export const formatCompactNumber = (num: number): string => {
  // Round down to nearest multiple of 10 (e.g., 833.3 -> 830)
  const floored = Math.floor(num / 10) * 10;
  return Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(floored);
};
