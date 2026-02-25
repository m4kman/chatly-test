import { clientEnv } from '@repo/env/client';

/**
 * Disables console logs for production.
 *
 * This function checks if the environment variable NEXT_PUBLIC_IS_DEBUG is set to true. If it is not, the function does nothing.
 * If the variable is true, it overrides the console.log, console.warn, and console.error functions with empty functions, effectively disabling the logs.
 *
 * @remarks
 * This function should be called in the production environment to prevent logging sensitive information to the console.
 */
export const disableConsoleLogsForProduction = () => {
  if (!clientEnv.NEXT_PUBLIC_IS_DEBUG) {
    return;
  }

  if (window) {
    window.console.log = () => {};
    window.console.warn = () => {};
    window.console.error = () => {};
  }
};
