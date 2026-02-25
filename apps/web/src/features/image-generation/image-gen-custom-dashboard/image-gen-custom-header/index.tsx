import type { FC } from 'react';

interface ImageGenCustomHeaderProps {
  icon: string;
  name: string;
  description: string;
}

export const ImageGenCustomHeader: FC<ImageGenCustomHeaderProps> = ({
  icon,
  name,
  description,
}) => {
  return (
    <div className="flex max-w-[768px] flex-col items-center justify-center gap-4">
      <div
        // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- SVG icon from trusted remote config
        dangerouslySetInnerHTML={{ __html: icon }}
        className="size-12 [&>svg]:size-12"
      />
      <div className="flex flex-col items-center justify-center gap-2">
        <p className="text-center text-heading-sm font-normal">{name}</p>
        <p className="text-center text-body-md font-normal text-secondary">
          {description}
        </p>
      </div>
    </div>
  );
};
