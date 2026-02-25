'use client';

import { createContext, use, useMemo, useState } from 'react';

interface ImageDragContextValue {
  isDraggingImage: boolean;
  startDragging: () => void;
  stopDragging: () => void;
}

const ImageDragContext = createContext<ImageDragContextValue | null>(null);

export const ImageDragProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isDraggingImage, setIsDraggingImage] = useState(false);

  const value = useMemo(
    () => ({
      isDraggingImage,
      startDragging: () => setIsDraggingImage(true),
      stopDragging: () => setIsDraggingImage(false),
    }),
    [isDraggingImage]
  );

  return <ImageDragContext value={value}>{children}</ImageDragContext>;
};

export const useImageDragContext = () => {
  const ctx = use(ImageDragContext);
  if (!ctx) {
    throw new Error('useImageDrag must be used within ImageDragProvider');
  }
  return ctx;
};
