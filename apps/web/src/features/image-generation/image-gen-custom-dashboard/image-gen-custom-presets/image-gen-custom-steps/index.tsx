import type { ImageGenCustomDashboardConfig } from '@repo/types/remote-config';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

interface ImageGenCustomStepsProps {
  creationSteps: ImageGenCustomDashboardConfig['creationSteps'];
  isUtmModelB: boolean;
}
export const ImageGenCustomSteps: FC<ImageGenCustomStepsProps> = ({
  creationSteps,
  isUtmModelB,
}) => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const currentVideo = videoRefs.current[currentVideoIndex];
    if (currentVideo) {
      currentVideo.play();
    }
  }, [currentVideoIndex]);

  const handleVideoEnd = (index: number) => {
    const totalVideos = creationSteps?.steps?.length ?? 0;
    if (totalVideos > 0) {
      setCurrentVideoIndex((index + 1) % totalVideos);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 px-4">
      <p
        className={cn('text-label-xl font-medium', {
          'text-body-sm font-normal text-secondary': !isUtmModelB,
        })}
      >
        {creationSteps?.title ?? ''}
      </p>
      <div className="flex size-full flex-col items-center gap-4 tablet:grid tablet:grid-cols-3 tablet:items-stretch tablet:gap-4">
        {creationSteps?.steps?.map((step, index) => (
          <div
            key={step.title}
            className="relative grid size-full grid-cols-[auto_1fr] items-stretch gap-2 tablet:flex tablet:w-[224px] tablet:flex-col desktop-sm:w-[320px]"
          >
            <div className="h-full w-[144px] tablet:h-[168px] tablet:w-[224px] desktop-sm:h-[240px] desktop-sm:w-[320px]">
              <motion.video
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                autoPlay={index === 0}
                muted
                playsInline
                poster={getCDNUrl(step.image)}
                src={getCDNUrl(step.video)}
                className="size-full rounded-2xl object-cover"
                onEnded={() => handleVideoEnd(index)}
              />
            </div>
            <p className="absolute top-2 right-0 left-2 size-fit rounded-lg bg-[#00000080] p-[10px] text-center text-body-xs font-medium text-inverse-fixed backdrop-blur-sm tablet:size-[44px] tablet:rounded-xl tablet:p-2 tablet:text-body-lg">
              0{index + 1}
            </p>
            <div
              className="flex size-full flex-col gap-2 rounded-2xl bg-surface-secondary p-4"
              id="asd"
            >
              <p className="text-body-sm font-medium tablet:text-body-md">
                {step.title}
              </p>
              <p className="text-body-xs text-secondary">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
