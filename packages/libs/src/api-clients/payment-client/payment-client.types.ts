export interface PaymentServerResponse<T> {
  result: T;
}

export interface PaymentServerError {
  code: string;
  expected: string;
  message: string;
  path: string[];
  received: string;
}

export interface PaymentServerErrorResponse {
  errors: PaymentServerError[];
}
