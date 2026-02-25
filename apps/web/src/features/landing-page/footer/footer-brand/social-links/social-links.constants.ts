import type { ComponentType, SVGProps } from 'react';

import { EmailFilledIcon } from '@repo/icons/email-filled';
import { InstagramIcon } from '@repo/icons/instagram';
import { TwitterIcon } from '@repo/icons/twitter';
import { YoutubeIcon } from '@repo/icons/youtube';
import { SocialLinksEnum } from '@repo/types/remote-config';

export const FOOTER_SOCIAL_ICONS: Record<
  SocialLinksEnum,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  [SocialLinksEnum.INSTAGRAM]: InstagramIcon,
  [SocialLinksEnum.TWITTER]: TwitterIcon,
  [SocialLinksEnum.YOUTUBE]: YoutubeIcon,
  [SocialLinksEnum.EMAIL]: EmailFilledIcon,
};
