import type { FC } from 'react';
import { getCDNUrl } from '@repo/utils/cdn';
import { motion } from 'motion/react';

interface FeatureVideoProps {
  poster: string;
  video: string;
}

export const FeatureVideo: FC<FeatureVideoProps> = ({ poster, video }) => {
  return (
    <div className="h-[343px] w-[343px] border-none tablet:h-[384px] tablet:w-[512px] xl:h-[512px] xl:w-[683px]">
      <motion.video
        layoutId="video"
        key={video}
        poster={getCDNUrl(poster)}
        src={getCDNUrl(video)}
        className="pointer-events-none size-full rounded-t-3xl object-cover"
        autoPlay
        loop
        playsInline
        muted
      />
    </div>
  );
};
