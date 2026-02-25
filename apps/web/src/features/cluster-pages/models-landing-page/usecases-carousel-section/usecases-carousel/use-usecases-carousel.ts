import type { EmblaCarouselType } from 'embla-carousel';
import type { ModelUsecase } from '@/types/strapi/cluster-pages/cluster-page-components';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useIsClient } from 'usehooks-ts';
import { useIsTablet } from '@/hooks/media-query';

import { AUTOPLAY_DELAY } from './usecases-carousel.constants';

interface UsecasesCarouselHookProps {
  usecases: ModelUsecase[];
  selectedIndex: number;
  emblaApi: EmblaCarouselType | undefined;
}

export const useUsecasesCarousel = ({
  usecases,
  selectedIndex,
  emblaApi,
}: UsecasesCarouselHookProps) => {
  const [progress, setProgress] = useState(0.2);
  const rafIdRef = useRef<number | null>(null);

  const isTablet = useIsTablet();
  const isClient = useIsClient();

  const nextModelName = useMemo(() => {
    return selectedIndex < usecases.length - 1
      ? usecases[selectedIndex + 1]?.heading
      : usecases[0]?.heading;
  }, [usecases, selectedIndex]);

  const updateProgress = useCallback(() => {
    if (!emblaApi) return;

    const autoplay = emblaApi.plugins()?.autoplay;
    if (!autoplay) return;

    const timeUntilNext = autoplay.timeUntilNext();

    if (timeUntilNext !== null) {
      const progressValue = 1 - timeUntilNext / AUTOPLAY_DELAY;
      setProgress(Math.max(0.2, Math.min(1, progressValue)));
    }

    // eslint-disable-next-line react-hooks/immutability
    rafIdRef.current = requestAnimationFrame(updateProgress);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const autoplay = emblaApi.plugins()?.autoplay;
    if (!autoplay) return;

    rafIdRef.current = requestAnimationFrame(updateProgress);

    const onSelect = () => {
      setProgress(0.2);
    };

    emblaApi.on('select', onSelect);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, updateProgress]);

  const { imageSrc, videoSrc } = useMemo(() => {
    if (isTablet || !isClient) {
      return {
        imageSrc: usecases[selectedIndex].image?.url,
        videoSrc: usecases[selectedIndex].video?.url,
      };
    }

    return {
      imageSrc: usecases[selectedIndex].mobileScreenImage?.url,
      videoSrc: usecases[selectedIndex].mobileScreenVideo?.url,
    };
  }, [usecases, selectedIndex, isTablet, isClient]);

  return { nextModelName, progress, imageSrc, videoSrc };
};
