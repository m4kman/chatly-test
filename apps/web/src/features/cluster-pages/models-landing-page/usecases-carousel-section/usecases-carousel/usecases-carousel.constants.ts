import Autoplay from 'embla-carousel-autoplay';

export const AUTOPLAY_DELAY = 5000;

export const EMBLA_CAROUSEL_OPTIONS = {
  loop: true,
  align: 'center',
} as const;

export const EMBLA_CAROUSEL_PLUGINS = [
  Autoplay({
    delay: AUTOPLAY_DELAY,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
  }),
];
