/**
 * This function returns a random value from the array.
 *
 * @param {T[]} arr - The array from which to get a random value.
 *
 * @returns {T} - The random value from the array.
 */
export const getRandomValueFromArr = <T>(arr: T[]): T | undefined => {
  return arr[Math.floor(Math.random() * arr.length)];
};
