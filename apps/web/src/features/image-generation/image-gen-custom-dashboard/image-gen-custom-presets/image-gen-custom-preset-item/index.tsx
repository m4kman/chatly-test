import type { ImageGenCustomDashboardConfig } from '@repo/types/remote-config';
import type { Dispatch, FC, RefObject, SetStateAction } from 'react';
import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

interface ImageGenCustomPresetItemProps {
  presetList: ImageGenCustomDashboardConfig['presetList'];
  setSelectedPresetIndex: Dispatch<SetStateAction<number | null>>;
  containerRef: RefObject<HTMLDivElement | null>;
  isUtmModelB: boolean;
  categoryContainerRef: RefObject<HTMLDivElement | null>;
}
export const ImageGenCustomPresetItem: FC<ImageGenCustomPresetItemProps> = ({
  presetList,
  setSelectedPresetIndex,
  containerRef,
  isUtmModelB,
  categoryContainerRef,
}) => {
  return (
    <div className="flex w-screen flex-col flex-wrap items-center gap-6 px-4 desktop-sm:w-full">
      <p
        className={cn('text-label-xl font-medium', {
          'text-body-sm font-normal text-secondary': isUtmModelB,
        })}
      >
        {presetList?.title ?? ''}
      </p>
      <div
        className="flex w-full gap-4 overflow-auto desktop:flex-wrap desktop:items-center desktop:justify-center"
        ref={categoryContainerRef}
      >
        {presetList?.presets?.map((preset, index) => (
          <button
            type="button"
            key={preset.label}
            className="relative h-[192px] w-[144px] shrink-0 tablet:h-[219px] tablet:w-[164px] desktop-sm:h-[256px] desktop-sm:w-[192px]"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setSelectedPresetIndex(index);
              containerRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
              });
            }}
          >
            <Image
              src={getCDNUrl(preset.image)}
              alt={preset.label}
              fill
              className="rounded-2xl object-cover"
            />
            <p className="absolute right-0 bottom-3 left-3 w-fit rounded-full bg-[#000000A3] px-3 py-1.5 text-body-sm font-medium text-inverse-fixed backdrop-blur-sm">
              {preset.label}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};
