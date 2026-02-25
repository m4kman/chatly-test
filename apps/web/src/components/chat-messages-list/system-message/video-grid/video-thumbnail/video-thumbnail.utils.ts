import { clientEnv } from '@repo/env/client';

export const getYouTubeVideoThumbnail = (url: string) => {
  const videoId = url.split('v=')[1].split('&')[0];
  return `${clientEnv.NEXT_PUBLIC_YOUTUBE_THUMBNAIL_URL}${videoId}/maxresdefault.jpg`;
};
