export enum HTTPClientErrorCodes {
  // Negative error codes are reserved for client side custom errors
  ABORTED = -1,
  // Unknown error code
  UNKNOWN = 418, // I'm a teapot cuz I have no idea what the status code should be here
}
