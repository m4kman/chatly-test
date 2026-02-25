import type { FC } from 'react';
import type {
  FileType,
  UploadingFiles,
} from '@/hooks/use-file-upload/use-file-upload.types';

import { isFileTypeImage } from '@repo/utils/file';

import { PromptDocumentPreview } from '../prompt-document-preview';
import { PromptImagePreview } from '../prompt-image-preview';
import { RemoveFileButton } from '../remove-file-button';

interface FilesPreviewLoadingProps {
  uploadingFiles: UploadingFiles;
  removeFile: (id: string, from: FileType) => void;
}

export const FilesPreviewLoading: FC<FilesPreviewLoadingProps> = ({
  uploadingFiles,
  removeFile,
}) => {
  return uploadingFiles.files.map((file, idx) => (
    <div key={file.id} className="relative">
      {isFileTypeImage(file.type) ? (
        <PromptImagePreview
          imageUrl={uploadingFiles?.filesContent[idx]}
          name={file.name}
          isUploading
          uploadProgress={uploadingFiles.filesProgress[idx] ?? 0}
        />
      ) : (
        <PromptDocumentPreview type={file.type} name={file.name} isUploading />
      )}
      <RemoveFileButton
        isUploading
        removeFile={() => removeFile(file.id, 'uploading')}
      />
    </div>
  ));
};
