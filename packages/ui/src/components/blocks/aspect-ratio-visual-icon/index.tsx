import type { PropsWithClassName } from '@repo/types/common';
import { cn } from '@repo/ui/cn';

interface AspectRatioVisualProps extends PropsWithClassName {
  aspectRatio: string | undefined;
  baseSize?: number;
  stroke?: number;
  padding?: number;
}

export const AspectRatioVisual = ({
  aspectRatio = '1:1',
  baseSize = 18,
  stroke = 1.5,
  padding = 1,
  className,
}: AspectRatioVisualProps) => {
  let width;
  let height;

  const [widthAspect = 1, heightAspect = 1] = aspectRatio
    .split(':')
    .map(Number);

  const iconBaseSize = baseSize - stroke;

  const paddingCalculated = stroke / 2 + padding;

  if (widthAspect > heightAspect) {
    width = iconBaseSize;
    height = iconBaseSize * (heightAspect / widthAspect);
  } else {
    height = iconBaseSize;
    width = iconBaseSize * (widthAspect / heightAspect);
  }
  return (
    <div
      className={cn(
        'flex shrink-0 grow-0 items-center justify-center',
        className
      )}
      style={{
        width: `${baseSize}px`,
        height: `${baseSize}px`,
        padding: `${paddingCalculated}px`,
      }}
    >
      <div
        style={{
          width: `${width - paddingCalculated}px`,
          boxShadow: `0 0 0 ${stroke}px currentColor`,
          height: `${height - paddingCalculated}px`,
          borderRadius: `${paddingCalculated}px`,
        }}
      />
    </div>
  );
};
