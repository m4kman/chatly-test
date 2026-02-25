import type { FC } from 'react';
import { getCDNUrl } from '@repo/utils/cdn';
import { motion } from 'motion/react';

interface GrowthCampaignVideoProps {
  poster: string;
  video: string;
}

export const GrowthCampaignVideo: FC<GrowthCampaignVideoProps> = ({
  poster,
  video,
}) => {
  return (
    <motion.video
      layoutId="video"
      key={video}
      poster={getCDNUrl(poster)}
      src={getCDNUrl(video)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="size-full object-contain"
      autoPlay
      loop
      playsInline
      muted
    />
  );
};
