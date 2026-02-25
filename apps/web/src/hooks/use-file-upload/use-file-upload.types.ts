export enum FileExtension {
  PDF = '.pdf',
  TXT = '.txt',
  CSV = '.csv',
  JSON = '.json',
  MD = '.md',
  HTML = '.html',
  DOCX = '.docx',
  PPTX = '.pptx',
  XLSX = '.xlsx',
  EPUB = '.epub',
}

export enum ImageFileExtension {
  PNG = '.png',
  JPG = '.jpg',
  JPEG = '.jpeg',
  WEBP = '.webp',
}

export const AllFileExtensions = {
  ...FileExtension,
  ...ImageFileExtension,
} as const;

export interface UploadedFile {
  id: string;
  name: string;
  type: string;
  url: string;
}

export interface UseFileUploadParams {
  id: string | null;
  onFilesUpdated: (files: UploadedFile[]) => void;
  dropzoneEnabled?: boolean;
  shouldAllowFileUpload?: boolean;
  isLandingPage?: boolean;
  acceptedFileTypes?: string[];
  acceptedMimeTypes?: Record<string, string[]>;
  maxFilesAllowed?: number;
  maxFileSizeInMB?: number;
}

export interface UploadingFiles {
  files: UploadingFileType[];
  filesContent: string[];
  filesProgress: number[];
}

export interface UploadingFileType {
  id: string;
  name: File['name'];
  size: File['size'];
  type: File['type'];
  lastModified: File['lastModified'];
}

export type FileType = 'uploaded' | 'uploading';
