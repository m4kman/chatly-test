export interface HTTPClientInterceptorOptions<V> {
  runWhen?: (config: V) => boolean;
}

export type Handler<V> = {
  onFulfilled?: ((value: V) => V | Promise<V>) | null;
  onRejected?: (<T>(error: T) => T) | null;
} & HTTPClientInterceptorOptions<V>;

export interface HTTPClientRequestInit extends Omit<RequestInit, 'body'> {
  body?: RequestInit['body'] | Record<string, unknown>;
  params?: ConstructorParameters<typeof URLSearchParams>[0];
}
