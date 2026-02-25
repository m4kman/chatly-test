// Inspired by axios library

import type {
  Handler,
  HTTPClientInterceptorOptions,
} from './interceptor-manager.types';

export class InterceptorManager<V> {
  handlers: (Handler<V> | null)[];

  constructor() {
    this.handlers = [];
  }

  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} onFulfilled The function to handle `then` for a `Promise`
   * @param {Function} onRejected The function to handle `reject` for a `Promise`
   *
   * @return {number} An ID used to remove interceptor later
   */
  // eslint-disable-next-line react/no-unnecessary-use-prefix
  use(
    onFulfilled?: Handler<V>['onFulfilled'],
    onRejected?: Handler<V>['onRejected'],
    options?: HTTPClientInterceptorOptions<V>
  ): number {
    this.handlers.push({
      onFulfilled,
      onRejected,
      ...(options ?? {}),
    });
    return this.handlers.length - 1;
  }

  /**
   * Remove an interceptor from the stack
   *
   * @param {number} id The ID that was returned by `use`
   *
   * @returns {boolean} `true` if the interceptor was removed, `false` otherwise
   */
  eject(id: number): boolean {
    if (this.handlers[id]) {
      this.handlers[id] = null;
      return true;
    }
    return false;
  }

  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear(): void {
    if (this.handlers) {
      this.handlers = [];
    }
  }

  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(fn: (h: Handler<V>) => void): void {
    this.handlers.forEach((h) => {
      if (h !== null) {
        fn(h);
      }
    });
  }
}
