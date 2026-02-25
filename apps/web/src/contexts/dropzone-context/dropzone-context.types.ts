import type { Dispatch, SetStateAction } from 'react';
import type { DropzoneState } from 'react-dropzone';

export interface DropzoneContextState {
  dropzone: DropzoneState | null;
  setDropzone: Dispatch<SetStateAction<DropzoneState | null>>;
  isDragActive: boolean;
  setIsDragActive: Dispatch<SetStateAction<boolean>>;
}
