import type {
  ImageGenPresets,
  ImageGenPresetsItem,
} from '@repo/types/remote-config';
import type { FC, RefObject } from 'react';
import { SearchIcon } from '@repo/icons/search';
import { isLandingPageRoute } from '@repo/utils/url';
import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';

import { useUtmModel } from '@/hooks/use-utm-model';

import { ImageGenPresetPrompt } from './image-gen-preset-prompt';

interface ImageGenPresetPromptsProps {
  selectedIndex: number | null;
  presetsContainerRef: RefObject<HTMLDivElement | null>;
  preset: ImageGenPresets | undefined;
  handlePresetPromptClick: (item: ImageGenPresetsItem) => void;
  handleExploreExamplesAndInspirations: () => void;
}

export const ImageGenPresetPrompts: FC<ImageGenPresetPromptsProps> = ({
  selectedIndex,
  presetsContainerRef,
  preset,
  handlePresetPromptClick,
  handleExploreExamplesAndInspirations,
}) => {
  const { isUtmModelFlow } = useUtmModel();
  const pathname = usePathname();
  const shouldShowExploreExamplesAndInspirations =
    !isLandingPageRoute(pathname);

  if (selectedIndex === null) return null;

  return (
    <motion.div
      ref={presetsContainerRef}
      className="-mt-5 flex w-full px-2 tablet:w-[704px] tablet:px-3 desktop-sm:w-[768px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex w-full flex-col">
        {preset?.presets.map((item, index) => {
          return (
            <motion.div
              key={item.prompt}
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.1 * index }}
              className="w-full border-b border-primary"
            >
              <ImageGenPresetPrompt
                {...item}
                handlePresetPromptClick={() => handlePresetPromptClick(item)}
              />
            </motion.div>
          );
        })}
        {!isUtmModelFlow && shouldShowExploreExamplesAndInspirations && (
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.1 * 4 }}
            className="w-full"
          >
            <button
              type="button"
              className="flex w-full gap-2 rounded-xl p-3 hover:bg-fill-hover"
              onClick={handleExploreExamplesAndInspirations}
            >
              <SearchIcon className="size-[18px]" />
              <span className="text-body-sm text-secondary">
                Explore examples and inspirations
              </span>
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
