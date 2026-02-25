import { useCallback, useMemo, useState } from 'react';

interface UseYoutubeVideoPlayerParams {
  src: string;
}
export const useYoutubeVideoPlayer = ({ src }: UseYoutubeVideoPlayerParams) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const embedUrl = useMemo(
    () =>
      src.includes('embed')
        ? src
        : src
            .replace('watch?v=', 'embed/')
            .replace('youtube', 'youtube-nocookie'),
    [src]
  );

  const onLoad = useCallback(() => setIsLoaded(true), []);

  return { embedUrl, onLoad, isLoaded };
};
