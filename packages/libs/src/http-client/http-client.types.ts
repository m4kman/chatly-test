export interface SuccessResponse<S> {
  code: 'success';
  data: S;
}

export interface ErrorResponse<E> {
  code: 'error';
  statusCode: number;
  error: E | Error;
}

export type BaseResponse<S, E> = SuccessResponse<S> | ErrorResponse<E>;

export interface HTTPClientConfig {
  throwOnError?: boolean;
}

export type RequestMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface HTTPClientConfigConfigWithErrorThrowing extends HTTPClientConfig {
  throwOnError: true;
}
export interface HTTPClientConfigConfigWithoutErrorThrowing extends HTTPClientConfig {
  throwOnError?: false;
}

export type HeadersGenerator = () => HeadersInit;
