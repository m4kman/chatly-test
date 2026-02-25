'use client';

import type { FC } from 'react';
import type { ModelsheroSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import Marquee from 'react-fast-marquee';

import { useIsClient } from 'usehooks-ts';

import { ModelCardItem } from './model-card-item';
import { ModelCardsCarouselSkeleton } from './model-cards-skeleton';

export const ModelCardsCarousel: FC<Pick<ModelsheroSection, 'modelCards'>> = ({
  modelCards,
}) => {
  const isClient = useIsClient();

  if (!isClient) return <ModelCardsCarouselSkeleton />;

  return (
    <div className="w-screen will-change-transform">
      <Marquee direction="left" speed={60} pauseOnHover autoFill>
        {modelCards.map((modelCard) => (
          <ModelCardItem
            key={modelCard.id}
            name={modelCard.modelName}
            description={modelCard.description}
            icon={modelCard.icon.url}
            image={modelCard.modelImage.url}
            chipText={modelCard.chipText}
            modelLink={modelCard.link}
          />
        ))}
      </Marquee>
    </div>
  );
};
