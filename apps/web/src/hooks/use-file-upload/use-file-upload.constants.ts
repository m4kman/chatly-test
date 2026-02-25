import type { UploadingFiles } from './use-file-upload.types';
import {
  AllFileExtensions,
  FileExtension,
  ImageFileExtension,
} from './use-file-upload.types';

export const MAX_FILES_ALLOWED = 5;
export const MAX_FILE_SIZE_MB = 20;
export const MAX_COMPRESSED_IMAGE_SIZE_MB = 1;
export const MAX_COMPRESSED_IMAGE_WIDTH_OR_HEIGHT_PX = 1024;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
export const MAX_FILES_ALLOWED_IMAGE_GEN = 2;

export const IMAGE_MIMETYPES = {
  'image/png': [ImageFileExtension.PNG],
  'image/jpg': [ImageFileExtension.JPG],
  'image/jpeg': [ImageFileExtension.JPEG],
  'image/webp': [ImageFileExtension.WEBP],
};

export const ACCEPTED_MIMETYPES: Record<string, string[]> = {
  ...IMAGE_MIMETYPES,
  'application/pdf': [FileExtension.PDF],
  'text/plain': [FileExtension.TXT],
  'text/csv': [FileExtension.CSV],
  'application/json': [FileExtension.JSON],
  'text/markdown': [FileExtension.MD],
  'text/html': [FileExtension.HTML],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': [
    FileExtension.DOCX,
  ],
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': [
    FileExtension.PPTX,
  ],
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': [
    FileExtension.XLSX,
  ],
  'application/epub+zip': [FileExtension.EPUB],
};

export const ACCEPTED_FILE_TYPES: string[] = Object.values(AllFileExtensions);
export const ACCEPTED_IMAGE_FILE_TYPES: string[] =
  Object.values(ImageFileExtension);

export const FILE_PICK_TOAST_ERRORS = {
  FileAmountLimit: `You can only upload up to ${MAX_FILES_ALLOWED} files`,
  FileSizeExceeded: `File size should be less than ${MAX_FILE_SIZE_MB}MB`,
  Default: 'Failed to upload files',
};

export const FILE_UPLOADING_EMPTY_STATE: UploadingFiles = {
  files: [],
  filesContent: [],
  filesProgress: [],
};
