import type { SearchParams } from '@repo/types/common';

/**
 * Retrieves a search parameter from the given `searchParams` object.
 * If the parameter is not found or is not a string, returns the provided default value.
 *
 * @template T - The type of the default value.
 * @param {SearchParams} searchParams - The object containing search parameters.
 * @param {string} name - The name of the search parameter to retrieve.
 * @param {T} defaultValue - The default value to return if the search parameter is not found or is not a string.
 * @returns {string | T} - The value of the search parameter if it exists and is a string, otherwise the default value.
 */
export const getSearchParam = <T = unknown>(
  searchParams: SearchParams,
  name: string,
  defaultValue: T
): string | T => {
  return searchParams[name] && typeof searchParams[name] === 'string'
    ? (searchParams[name] as string)
    : defaultValue;
};
