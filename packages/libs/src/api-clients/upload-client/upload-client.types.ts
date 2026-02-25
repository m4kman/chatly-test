interface FileItem {
  id: string;
  name: string;
  url: string;
}

export interface UploadServerResponse {
  files: FileItem[];
}

export interface UploadServerError {
  code: string;
  expected: string;
  message: string;
  path: string[];
  received: string;
}

export interface UploadServerErrorResponse {
  errors: UploadServerError[];
}
