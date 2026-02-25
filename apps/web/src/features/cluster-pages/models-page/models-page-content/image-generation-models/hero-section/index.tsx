'use client';

import type { FC } from 'react';
import type {
  BrandsMarqueeSection,
  ImageGenerationHeroSection,
} from '@/types/strapi/cluster-pages/cluster-page-components';
import { ArrowRight } from '@repo/icons/arrow-right';
import { Button } from '@repo/ui/button';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';
import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';

import Link from 'next/link';
import { BrandsBanner } from '@/features/cluster-pages/common/brands-banner';

interface HeroSectionProps extends ImageGenerationHeroSection {
  brandsMarquee: BrandsMarqueeSection;
}

export const HeroSection: FC<HeroSectionProps> = ({
  title,
  subtitle,
  buttonText,
  buttonUrl,
  images,
  brandsMarquee,
}) => {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Fade(),
    Autoplay({ delay: 4000 }),
  ]);

  return (
    <div className="dark relative flex min-h-[375px] flex-col items-center justify-center gap-4 overflow-hidden px-4 py-6 pt-(--landing-page-navbar-height-mobile) tablet:min-h-[515px] tablet:items-start tablet:gap-7 tablet:p-12 tablet:pt-(--landing-page-navbar-height) laptop:min-h-[585px] desktop-sm:min-h-[685px] desktop-sm:px-16 desktop:min-h-[768px] desktop:px-[164px] xl:min-h-[1024px]">
      <div className="absolute inset-0 bg-black" ref={emblaRef}>
        <div className="flex h-full w-screen">
          {images.map((image) => (
            <div
              key={image.id}
              className="relative h-full min-w-0 shrink-0 grow-0 basis-full transition-opacity duration-1000 ease-linear"
            >
              <Image
                src={image.url}
                alt={image.alternativeText || image.name}
                fill
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="z-10 flex max-w-[550px] flex-col gap-4 text-center tablet:text-start desktop:max-w-[730px]">
        <h1 className="text-heading-lg font-medium text-primary tablet:text-heading-xl tablet:font-semibold desktop-sm:text-display-xs xl:text-display-md">
          {title}
        </h1>
        <p className="text-body-xs text-primary tablet:text-body-sm desktop-sm:text-body-md xl:text-heading-xs">
          {subtitle}
        </p>
      </div>

      <Button
        asChild
        variant="primary"
        size="lg"
        shape="pill"
        className="mb-14"
      >
        <Link href={buttonUrl} prefetch>
          {buttonText} <ArrowRight className="hidden size-5 xl:block" />
        </Link>
      </Button>

      <div className="absolute right-0 -bottom-1 left-0 z-10 mx-auto tablet:bottom-6 tablet:max-w-[672px] laptop:max-w-[928px] desktop-sm:bottom-9 desktop-sm:max-w-[1088px] desktop:max-w-[1248px] xl:bottom-[52px] xl:max-w-[1406px]">
        <BrandsBanner
          {...brandsMarquee}
          variant="igModelsPage"
          showTitle={false}
          hasFadingGradients={false}
          logoVariant="default"
        />
      </div>
    </div>
  );
};
