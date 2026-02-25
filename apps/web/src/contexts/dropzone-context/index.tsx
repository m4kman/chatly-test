import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import type { DropzoneState } from 'react-dropzone';
import type { DropzoneContextState } from './dropzone-context.types';

import { createContext, use, useMemo, useState } from 'react';
import { DropzoneOverlay } from './dropzone-context.utils';

const DropzoneContext = createContext<DropzoneContextState | null>(null);

export const DropzoneProvider: FC<PropsWithChildren> = ({ children }) => {
  const [dropzone, setDropzone] = useState<DropzoneState | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const value = useMemo(
    () => ({
      dropzone,
      setDropzone,
      isDragActive,
      setIsDragActive,
    }),
    [dropzone, isDragActive]
  );

  return (
    <DropzoneContext value={value}>
      <div {...dropzone?.getRootProps()} className="z-0 size-full">
        <input {...dropzone?.getInputProps()} className="hidden" />

        {isDragActive && <DropzoneOverlay />}

        {children}
      </div>
    </DropzoneContext>
  );
};

export const useDropzoneContext = (): DropzoneContextState => {
  const context = use(DropzoneContext);

  if (!context) {
    throw new Error(
      'useDropzoneContext must be used within a DropzoneProvider'
    );
  }

  return context;
};
