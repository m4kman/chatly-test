import type { FC } from 'react';
import { getCDNUrl } from '@repo/utils/cdn';
import { motion } from 'motion/react';
import { useRef } from 'react';

interface ImageGenCustomVideoProps {
  video: string;
  image: string;
}
export const ImageGenCustomVideo: FC<ImageGenCustomVideoProps> = ({
  video,
  image,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  return (
    <motion.video
      ref={videoRef}
      onViewportEnter={() => {
        videoRef.current?.play();
      }}
      onViewportLeave={() => {
        videoRef.current?.pause();
      }}
      autoPlay={false}
      muted
      loop
      playsInline
      src={getCDNUrl(video)}
      poster={getCDNUrl(image)}
      className="size-full rounded-2xl bg-surface-secondary object-cover"
    />
  );
};
