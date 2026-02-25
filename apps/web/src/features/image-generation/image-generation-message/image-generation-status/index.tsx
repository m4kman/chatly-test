import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

interface ImageGenerationStatusProps extends PropsWithClassName {
  isFinished?: boolean;
  totalLength: number;
}

export const ImageGenerationStatus: FC<ImageGenerationStatusProps> = ({
  isFinished,
  totalLength,
  className,
}) => {
  return (
    <p className={cn('text-body-sm text-primary', className)}>
      {isFinished ? (
        <>Wohoo! Image{totalLength > 1 ? 's' : ''} generated!</>
      ) : (
        <>Generating image{totalLength > 1 ? 's' : ''}..</>
      )}
    </p>
  );
};
