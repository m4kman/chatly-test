import type { FC } from 'react';
import type {
  FileType,
  UploadingFiles,
} from '@/hooks/use-file-upload/use-file-upload.types';
import type { ChatFileContent } from '@/types/chat';

import { cn } from '@repo/ui/cn';
import { ScrollArea, ScrollBar } from '@repo/ui/scroll-area';

import { FilesPreviewLoading } from './files-preview-loading';
import { PromptDocumentPreview } from './prompt-document-preview';
import { PromptImagePreview } from './prompt-image-preview';
import { RemoveFileButton } from './remove-file-button';

interface FilesPreviewProps {
  uploadingFiles: UploadingFiles;
  files: ChatFileContent[];
  removeFile: (id: string, from: FileType) => void;
}

export const FilesPreview: FC<FilesPreviewProps> = ({
  uploadingFiles,
  files,
  removeFile,
}) => {
  if (files.length === 0 && uploadingFiles?.files.length === 0) {
    return null;
  }

  return (
    <ScrollArea type="auto" className="has-data-[state=visible]:pb-1.5">
      <div className="flex w-full gap-2 pt-3">
        {files.map((file) => (
          <div
            key={file.id}
            className={cn('group/attachment relative', {
              'rounded-2xl':
                files.length === 1 && files[0].type === 'image_url',
            })}
          >
            {file.type === 'image_url' && (
              <PromptImagePreview
                imageUrl={file.file_url.url}
                name={file.name}
              />
            )}

            {file.type === 'file' && (
              <PromptDocumentPreview type={file.mimetype} name={file.name} />
            )}
            <RemoveFileButton
              removeFile={() => removeFile(file.id, 'uploaded')}
            />
          </div>
        ))}

        <FilesPreviewLoading
          uploadingFiles={uploadingFiles}
          removeFile={removeFile}
        />
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
};
