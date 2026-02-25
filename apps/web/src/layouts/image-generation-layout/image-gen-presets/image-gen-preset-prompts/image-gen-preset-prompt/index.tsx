import type { ImageGenPresetsItem } from '@repo/types/remote-config';
import type { FC } from 'react';

interface ImageGenPresetPromptProps extends ImageGenPresetsItem {
  handlePresetPromptClick: (prompt: string) => void;
}
export const ImageGenPresetPrompt: FC<ImageGenPresetPromptProps> = ({
  prompt,
  icon,
  handlePresetPromptClick,
}) => {
  return (
    <button
      type="button"
      className="flex w-full gap-2 rounded-xl p-3 hover:bg-fill-hover"
      onClick={() => handlePresetPromptClick(prompt)}
    >
      <div
        // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- SVG icon from trusted remote config
        dangerouslySetInnerHTML={{ __html: icon }}
        className="flex items-center [&>svg]:size-[18px] [&>svg]:shrink-0"
      />
      <span className="text-body-sm text-secondary">{prompt}</span>
    </button>
  );
};
