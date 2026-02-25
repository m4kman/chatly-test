import type {
  BaseResponse,
  ErrorResponse,
  HeadersGenerator,
  HTTPClientConfigConfigWithErrorThrowing,
  HTTPClientConfigConfigWithoutErrorThrowing,
  RequestMethod,
  SuccessResponse,
} from './http-client.types';

import type { HTTPClientRequestInit } from './interceptor-manager/interceptor-manager.types';
import { HTTPClientErrorCodes } from './http-client.utils';
import { InterceptorManager } from './interceptor-manager';

// TODO:@hammadmaqsood24 add content-type header if it is not already set
// TODO:@hammadmaqsood24 add support for running onRejected in case of request interceptors
// TODO:@hammadmaqsood24 add support for runWhen with interceptor manager so that we can run an interceptor only when a certain condition is met
// TODO:@hammadmaqsood24 add support for timeout but only if we can do it in a way that doesn't break the next.js caching (https://nextjs.org/docs/app/building-your-application/caching#opting-out)

export class HTTPClient<GenericError = any> {
  private _baseURL: string;

  interceptors: {
    request: InterceptorManager<RequestInit>;
    response: InterceptorManager<any>;
  };

  private readonly defaultHeadersGenerator: HeadersGenerator;

  public constructor(args?: {
    baseURL: string;
    defaultHeadersGenerator?: HeadersGenerator;
  }) {
    this._baseURL = args?.baseURL ?? '';
    this.interceptors = {
      request: new InterceptorManager(),
      response: new InterceptorManager(),
    };
    this.defaultHeadersGenerator =
      args?.defaultHeadersGenerator ?? (() => ({}));
  }

  private async processSuccessResponse<S>(
    response: Response
  ): Promise<SuccessResponse<S>> {
    // Process successful response
    const contentType = response.headers.get('content-type');
    let data: S;
    // TODO:@hammadmaqsood24 need to find a better way to handle image responses and other content types
    if (contentType?.includes('image')) data = (await response.blob()) as S;
    else data = await response.json();

    // TODO:@hammadmaqsood24 need to find a better way to handle response interceptors
    // Apply successful response interceptors
    let interceptedResponse = {
      data,
      response,
    };
    for (let i = 0; i < this.interceptors.response.handlers.length; i += 1) {
      const interceptor = this.interceptors.response.handlers[i];
      if (interceptor && interceptor.onFulfilled) {
        interceptedResponse =
          await interceptor.onFulfilled(interceptedResponse);
      }
    }

    return { code: 'success', data: interceptedResponse.data };
  }

  private async processErrorResponse<E = GenericError>(
    response: Response
  ): Promise<BaseResponse<never, E>> {
    const responseContentType = response.headers.get('content-type');

    let errorData: E | Error;
    try {
      if (responseContentType?.includes('json')) {
        errorData = await response.json();
      } else if (responseContentType?.includes('text/')) {
        const errorText = await response.text();
        errorData = new Error(errorText);
      } else {
        errorData = new Error('Error response was not JSON or HTML');
      }
    } catch {
      errorData = new Error('Could not parse error data from response');
    }

    const error: ErrorResponse<E> = {
      code: 'error',
      error: errorData,
      statusCode: response.status,
    };

    // Apply response interceptors for errors
    let interceptedError = error;
    this.interceptors.response.forEach((interceptor) => {
      interceptedError = interceptor.onRejected
        ? interceptor.onRejected(interceptedError)
        : interceptedError;
    });

    return error;
  }

  private async processResponse<S, E = GenericError>(
    response: Response
  ): Promise<BaseResponse<S, E>> {
    if (response.ok) return this.processSuccessResponse<S>(response);
    return this.processErrorResponse<E>(response);
  }

  private prepareBody(
    method: RequestMethod,
    requestOptions?: HTTPClientRequestInit
  ): RequestInit['body'] {
    if (['GET', 'HEAD'].includes(method)) {
      return undefined;
    }
    if (
      requestOptions?.body === null ||
      requestOptions?.body === undefined ||
      requestOptions?.body instanceof FormData ||
      requestOptions?.body instanceof URLSearchParams ||
      requestOptions?.body instanceof Blob ||
      requestOptions?.body instanceof ArrayBuffer ||
      requestOptions?.body instanceof ReadableStream ||
      ArrayBuffer.isView(requestOptions?.body)
    ) {
      return requestOptions?.body;
    }
    if (typeof requestOptions?.body === 'object') {
      return JSON.stringify(requestOptions.body);
    }
    return requestOptions.body;
  }

  private prepareHeaders(requestOptions?: HTTPClientRequestInit): HeadersInit {
    const headers: HeadersInit = {
      ...this.defaultHeadersGenerator(),
      ...(requestOptions?.headers ?? {}),
    };
    return headers;
  }

  private createInitialRequestConfig(
    method: RequestMethod,
    requestOptions?: HTTPClientRequestInit
  ): RequestInit {
    const body = this.prepareBody(method, requestOptions);
    const finalHeaders = this.prepareHeaders(requestOptions);

    // Create initial request config
    const requestConfig: RequestInit = {
      ...requestOptions,
      body,
      method,
      headers: finalHeaders,
    };

    return requestConfig;
  }

  private async prepareRequest(
    method: RequestMethod,
    requestOptions?: HTTPClientRequestInit
  ): Promise<RequestInit> {
    // Create initial request config
    let requestConfig = this.createInitialRequestConfig(method, requestOptions);

    // Apply request interceptors
    for (let i = 0; i < this.interceptors.request.handlers.length; i += 1) {
      const interceptor = this.interceptors.request.handlers[i];
      if (interceptor && interceptor.onFulfilled) {
        requestConfig = await interceptor.onFulfilled(requestConfig);
      }
    }

    return requestConfig;
  }

  private prepareUrl(
    url: string,
    requestOptions?: HTTPClientRequestInit
  ): string {
    const urlSearchParamsString = new URLSearchParams(requestOptions?.params);
    const fullUrl = `${this._baseURL}${url}${
      urlSearchParamsString.toString().length > 0
        ? `?${urlSearchParamsString}`
        : ''
    }`;
    return fullUrl;
  }

  // method overloads
  private async makeFetchRequest<S>(
    method: RequestMethod,
    url: string,
    requestOptions: HTTPClientRequestInit | undefined | null,
    config: HTTPClientConfigConfigWithErrorThrowing
  ): Promise<SuccessResponse<S>>;

  private async makeFetchRequest<S, E = GenericError>(
    method: RequestMethod,
    url: string,
    requestOptions?: HTTPClientRequestInit,
    config?: HTTPClientConfigConfigWithoutErrorThrowing
  ): Promise<BaseResponse<S, E>>;

  private async makeFetchRequest<S, E = GenericError>(
    method: RequestMethod,
    url: string,
    requestOptions?: HTTPClientRequestInit,
    config?:
      | HTTPClientConfigConfigWithErrorThrowing
      | HTTPClientConfigConfigWithoutErrorThrowing
  ): Promise<BaseResponse<S, E> | SuccessResponse<S>> {
    try {
      // Prepare url
      const fullUrl = this.prepareUrl(url, requestOptions);
      // Create initial request config
      const requestConfig = await this.prepareRequest(method, requestOptions);
      // Make request
      const response = await fetch(fullUrl, requestConfig);
      // Process response
      const result = await this.processResponse<S, E>(response);

      // Throw error if needed
      if (result.code === 'error') throw result;
      return result;
    } catch (error: any) {
      let errorResponse: ErrorResponse<E>;
      if (error.code === 'error') {
        // if error is already an ErrorResponse, use it
        errorResponse = error;
      } else {
        // else if error is not already an ErrorResponse, create a new one
        errorResponse = {
          code: 'error',
          statusCode: requestOptions?.signal?.aborted
            ? HTTPClientErrorCodes.ABORTED
            : HTTPClientErrorCodes.UNKNOWN,
          error: new Error(error.message || 'Something went wrong'),
        };
      }
      if (config?.throwOnError) throw errorResponse;
      return errorResponse;
    }
  }

  public get<S>(
    url: string,
    requestOptions: HTTPClientRequestInit | undefined | null,
    config: HTTPClientConfigConfigWithErrorThrowing
  ): Promise<SuccessResponse<S>>;

  public get<S, E = GenericError>(
    url: string,
    requestOptions?: HTTPClientRequestInit,
    config?: HTTPClientConfigConfigWithoutErrorThrowing
  ): Promise<BaseResponse<S, E>>;

  public get<S, E = GenericError>(
    url: string,
    requestOptions?: HTTPClientRequestInit,
    config?:
      | HTTPClientConfigConfigWithErrorThrowing
      | HTTPClientConfigConfigWithoutErrorThrowing
  ) {
    if (config?.throwOnError)
      return this.makeFetchRequest<S>('GET', url, requestOptions, config);
    return this.makeFetchRequest<S, E>('GET', url, requestOptions, config);
  }

  public post<S>(
    url: string,
    requestOptions: HTTPClientRequestInit | undefined | null,
    config: HTTPClientConfigConfigWithErrorThrowing
  ): Promise<SuccessResponse<S>>;

  public post<S, E = GenericError>(
    url: string,
    requestOptions?: HTTPClientRequestInit,
    config?: HTTPClientConfigConfigWithoutErrorThrowing
  ): Promise<BaseResponse<S, E>>;

  public post<S, E = GenericError>(
    url: string,
    requestOptions?: HTTPClientRequestInit,
    config?:
      | HTTPClientConfigConfigWithErrorThrowing
      | HTTPClientConfigConfigWithoutErrorThrowing
  ) {
    if (config?.throwOnError)
      return this.makeFetchRequest<S>('POST', url, requestOptions, config);
    return this.makeFetchRequest<S, E>('POST', url, requestOptions, config);
  }

  public put<S>(
    url: string,
    requestOptions: HTTPClientRequestInit | undefined | null,
    config: HTTPClientConfigConfigWithErrorThrowing
  ): Promise<SuccessResponse<S>>;

  public put<S, E = GenericError>(
    url: string,
    requestOptions?: HTTPClientRequestInit,
    config?: HTTPClientConfigConfigWithoutErrorThrowing
  ): Promise<BaseResponse<S, E>>;

  public put<S, E = GenericError>(
    url: string,
    requestOptions?: HTTPClientRequestInit,
    config?:
      | HTTPClientConfigConfigWithErrorThrowing
      | HTTPClientConfigConfigWithoutErrorThrowing
  ) {
    if (config?.throwOnError)
      return this.makeFetchRequest<S>('PUT', url, requestOptions, config);
    return this.makeFetchRequest<S, E>('PUT', url, requestOptions, config);
  }

  public patch<S>(
    url: string,
    requestOptions: HTTPClientRequestInit | undefined | null,
    config: HTTPClientConfigConfigWithErrorThrowing
  ): Promise<SuccessResponse<S>>;

  public patch<S, E = GenericError>(
    url: string,
    requestOptions?: HTTPClientRequestInit,
    config?: HTTPClientConfigConfigWithoutErrorThrowing
  ): Promise<BaseResponse<S, E>>;

  public patch<S, E = GenericError>(
    url: string,
    requestOptions?: HTTPClientRequestInit,
    config?:
      | HTTPClientConfigConfigWithErrorThrowing
      | HTTPClientConfigConfigWithoutErrorThrowing
  ) {
    if (config?.throwOnError)
      return this.makeFetchRequest<S>('PATCH', url, requestOptions, config);
    return this.makeFetchRequest<S, E>('PATCH', url, requestOptions, config);
  }

  public delete<S>(
    url: string,
    requestOptions: HTTPClientRequestInit | undefined | null,
    config: HTTPClientConfigConfigWithErrorThrowing
  ): Promise<SuccessResponse<S>>;

  public delete<S, E = GenericError>(
    url: string,
    requestOptions?: HTTPClientRequestInit,
    config?: HTTPClientConfigConfigWithoutErrorThrowing
  ): Promise<BaseResponse<S, E>>;

  public delete<S, E = GenericError>(
    url: string,
    requestOptions?: HTTPClientRequestInit,
    config?:
      | HTTPClientConfigConfigWithErrorThrowing
      | HTTPClientConfigConfigWithoutErrorThrowing
  ) {
    if (config?.throwOnError)
      return this.makeFetchRequest<S>('DELETE', url, requestOptions, config);
    return this.makeFetchRequest<S, E>('DELETE', url, requestOptions, config);
  }
}

export default HTTPClient;
