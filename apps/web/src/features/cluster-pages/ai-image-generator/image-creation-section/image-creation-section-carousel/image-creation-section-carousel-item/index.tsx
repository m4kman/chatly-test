import type { FC } from 'react';
import { FeatureList } from '@repo/constants/features';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { Button } from '@repo/ui/button';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';
import { useCallback } from 'react';

import { IMAGE_GEN_SEARCH_PARAMS } from '@/constants/image-generation';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useImageGenInspiration } from '@/hooks/use-image-gen-inspiration';
import { useRedirectHandler } from '@/hooks/use-redirect-handler';

interface ImageGenerationSectionCarouselItemProps {
  prompt: string;
  imageUrl: string;
  buttonText: string;
  blurHash: string;
  styleId: string;
  aspectRatio: string;
}

export const ImageGenerationSectionCarouselItem: FC<
  ImageGenerationSectionCarouselItemProps
> = ({ prompt, imageUrl, buttonText, blurHash, styleId, aspectRatio }) => {
  const { setCarryForward } = useCarryForward();
  const { handleRedirect } = useRedirectHandler();

  const { newUrl, blurHashUrl } = useImageGenInspiration({
    imageUrl,
    styleId,
    blurHash,
  });

  const redirectToImageGeneration = useCallback(() => {
    setCarryForward({
      prompt,
      feature: FeatureList.IMAGE_GENERATION,
      shouldNotRun: true,
    });

    handleRedirect({
      baseRedirectUrl: ABSOLUTE_ROUTES.IMAGE,
      redirectSearchParams: {
        [IMAGE_GEN_SEARCH_PARAMS.ASPECT_RATIO]: aspectRatio,
        [IMAGE_GEN_SEARCH_PARAMS.MODEL]: styleId,
        [SEARCH_PARAM_KEYS.SHOULD_CARRY_FORWARD]: 'true',
      },
      redirectWithAuth: true,
    });
  }, [prompt, aspectRatio, styleId, setCarryForward, handleRedirect]);

  return (
    <div className="group relative h-[342px] w-[250px] shrink-0 overflow-hidden rounded-xl bg-fill-secondary bg-cover bg-center">
      <Image
        src={getCDNUrl(newUrl)}
        alt={prompt}
        fill
        className="cursor-pointer object-cover transition-transform duration-300 hover:scale-105"
        {...(blurHashUrl
          ? { placeholder: 'blur', blurDataURL: blurHashUrl }
          : undefined)}
      />
      <div className="absolute right-0 bottom-0 left-0 flex translate-y-full flex-col items-center gap-2 rounded-b-xl bg-linear-to-tr from-black to-transparent p-3 opacity-0 backdrop-blur-sm transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
        <span className="line-clamp-2 translate-y-4 text-center text-label-sm font-medium break-all text-inverse-fixed opacity-0 transition-all delay-75 duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          {prompt}
        </span>
        <Button
          variant="tertiary"
          size="xs"
          shape="pill"
          className="translate-y-4 opacity-0 transition-all delay-200 duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100"
          onClick={redirectToImageGeneration}
        >
          {buttonText}
        </Button>
      </div>
    </div>
  );
};
