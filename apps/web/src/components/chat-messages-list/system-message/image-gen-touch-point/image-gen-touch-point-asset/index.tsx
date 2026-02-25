import type { ComponentProps } from 'react';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

export const ImageGenTouchpointAsset = ({
  alt,
  className,
  width = 40,
  height = 40,
  ...props
}: ComponentProps<typeof Image>) => (
  <Image
    alt={alt}
    width={width}
    height={height}
    className={cn(
      'size-10 overflow-hidden rounded-[10px] border border-secondary bg-surface object-cover',
      className
    )}
    {...props}
  />
);
