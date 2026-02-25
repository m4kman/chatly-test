export interface UserBasedFlagsClientSuccessResponse<T> {
  result: T;
}

export interface UserBasedFlagsClientErrorResponse {
  status: 'error';
  code: number;
  message: string;
}
