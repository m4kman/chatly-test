'use client';

import { getCDNUrl } from '@repo/utils/cdn';
import { isEmpty } from 'lodash';
import { motion } from 'motion/react';
import { useTheme } from 'next-themes';
import { useMemo } from 'react';

import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';
import { useGetAssetStatus } from '@/hooks/assets';

import { ImageGeneratedAssetsList } from '../image-generated-assets-list';

export const ImageArtifact = () => {
  const { chatId, registerScrollContainer } = useImageGenContext();

  const { resolvedTheme } = useTheme();

  const { data: chatAssets } = useGetAssetStatus({
    id: chatId,
    type: 'chat',
  });

  const backgroundUrl = useMemo(
    () =>
      resolvedTheme === 'dark'
        ? getCDNUrl('images/image-gen-v2/image-artifact-dot-dark-1.webp')
        : getCDNUrl('images/image-gen-v2/image-artifact-dot-white.webp'),
    [resolvedTheme]
  );

  if (!chatAssets || isEmpty(chatAssets)) return null;

  return (
    <motion.div
      ref={registerScrollContainer}
      initial={{
        opacity: 0,
        x: 150,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 380,
        damping: 30,
        mass: 0.8,
        ease: [0.86, 0.04, 0.67, 0.24],
      }}
      className="scrollbar-minimal relative hidden size-full max-w-[896px] flex-col overflow-x-hidden bg-contain bg-repeat px-4 will-change-transform tablet:flex"
      style={{ backgroundImage: `url(${backgroundUrl})` }}
    >
      <ImageGeneratedAssetsList data={chatAssets} />
    </motion.div>
  );
};
