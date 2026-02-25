/**
 * Set a value in session storage
 * @param key - The key to set
 * @param value - The value to set
 */
export const setAnalyticsTermInSessionStorage = (
  key: string,
  value: string
) => {
  sessionStorage.setItem(key, value);
};

/**
 * Get a value from session storage
 * @param key - The key to get
 * @returns The value of the key
 */
export const getAnalyticsTermFromSessionStorage = (key: string) => {
  return sessionStorage.getItem(key);
};
