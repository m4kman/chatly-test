import type { FC } from 'react';
import type { BrandsBannerVariantProps } from './brands-banner.utils';
import type { BrandsMarqueeSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import { cn } from '@repo/ui/cn';

import Image from 'next/image';

import Marquee from 'react-fast-marquee';
import {
  imageContainerVariants,
  imageVariants,
  logosContainerLeftGradientVariants,
  logosContainerRightGradientVariants,
  logosContainerVariants,
  mainContainerVariants,
  marqueeContainerVariants,
  titleVariants,
} from './brands-banner.utils';

interface BrandsBannerProps extends BrandsMarqueeSection {
  variant?: BrandsBannerVariantProps['variant'];
  hasFadingGradients?: boolean;
  showTitle?: boolean;
  logoVariant?: 'fill' | 'default';
}

export const BrandsBanner: FC<BrandsBannerProps> = ({
  title,
  logos,
  hasFadingGradients = true,
  showTitle = true,
  logoVariant = 'fill',
  variant = 'default',
}) => {
  return (
    <div className={cn(mainContainerVariants({ variant }))}>
      {showTitle && <p className={cn(titleVariants({ variant }))}>{title}</p>}
      <div className={cn(logosContainerVariants({ variant }))}>
        {hasFadingGradients && (
          <>
            <div
              className={cn(logosContainerLeftGradientVariants({ variant }))}
            />
            <div
              className={cn(logosContainerRightGradientVariants({ variant }))}
            />
          </>
        )}
        <Marquee autoFill className={cn(marqueeContainerVariants({ variant }))}>
          {logos?.map((logo) => (
            <div
              className={cn(imageContainerVariants({ variant }))}
              key={logo.id}
            >
              {logoVariant === 'fill' ? (
                <Image
                  src={logo.url}
                  fill
                  alt={logo.alternativeText || logo.name}
                  className={cn(imageVariants({ variant }))}
                />
              ) : (
                <Image
                  key={logo.id}
                  src={logo.url}
                  width={logo.width}
                  height={logo.height}
                  alt={logo.alternativeText || logo.name}
                  className={cn(imageVariants({ variant }))}
                />
              )}
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
};
