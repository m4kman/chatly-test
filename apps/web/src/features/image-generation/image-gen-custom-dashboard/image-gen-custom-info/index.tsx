import type { ImageGenCustomDashboardConfig } from '@repo/types/remote-config';
import type { FC, RefObject } from 'react';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { useQueryState } from 'nuqs';

import { IMAGE_GEN_SEARCH_PARAMS } from '@/constants/image-generation';

import { ImageGenCustomVideo } from './image-gen-custom-video';

interface ImageGenCustomInfoProps {
  modelInfo: ImageGenCustomDashboardConfig['modelInfo'];
  containerRef: RefObject<HTMLDivElement | null>;
}
export const ImageGenCustomInfo: FC<ImageGenCustomInfoProps> = ({
  modelInfo,
  containerRef,
}) => {
  const [, setIsFocused] = useQueryState(IMAGE_GEN_SEARCH_PARAMS.IS_FOCUSED);
  return (
    <div className="flex flex-col items-center gap-16 px-4 pb-16">
      <p className="text-center text-heading-sm font-normal">
        {modelInfo?.title ?? ''}
      </p>
      <div className="flex size-full flex-col items-center gap-12 tablet:gap-16">
        {modelInfo?.cards?.map((card, index) => (
          <div
            key={card.title}
            className={cn(
              'flex flex-col items-center gap-12 tablet:flex-row tablet:gap-8 desktop-sm:gap-16',
              {
                'tablet:flex-row-reverse': index % 2 !== 0,
              }
            )}
          >
            <div className="h-[256px] w-[341px] desktop-sm:h-[384px] desktop-sm:w-[512px]">
              <ImageGenCustomVideo video={card.video} image={card.image} />
            </div>
            <div className="flex w-[341px] flex-col items-start justify-start gap-4 tablet:w-[324px] tablet:gap-6 desktop-sm:w-[366px]">
              <div className="flex flex-col items-start justify-start gap-1 tablet:gap-2">
                <p className="text-body-lg font-medium">{card.title ?? ''}</p>
                <p className="text-body-sm font-normal text-secondary">
                  {card.description ?? ''}
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                shape="pill"
                onClick={() => {
                  containerRef.current?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center',
                  });
                  setIsFocused('true');
                }}
                className="text-label-md font-medium"
              >
                {card.buttonText ?? ''}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
