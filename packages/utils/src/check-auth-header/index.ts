import { HEADER_KEYS } from '@repo/constants/header-keys';

/**
 * Checks if the request has an authorization header.
 *
 * @param {HeadersInit} headers - The headers of the request.
 * @returns {boolean} - True if the request has an authorization header, false otherwise.
 */
export const hasAuthorizationHeader = (headers?: HeadersInit): boolean => {
  if (!headers) return false;
  if (headers instanceof Headers) {
    return headers.has(HEADER_KEYS.AUTHORIZATION);
  }
  if (Array.isArray(headers)) {
    return headers.some(
      ([key]) => key.toLowerCase() === HEADER_KEYS.AUTHORIZATION
    );
  }
  return HEADER_KEYS.AUTHORIZATION in headers;
};
