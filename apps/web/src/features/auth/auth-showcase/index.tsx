import type { FC } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

import { useTypewriterCycle } from '@/hooks/use-typewriter-cycle';
import { AuthShowcaseContent } from './auth-showcase-content';
import { AuthShowcaseModels } from './auth-showcase-models';

export const AuthShowcase: FC = () => {
  const authShowcase = useRemoteConfigStoreContext(
    (state) => state.authShowcase
  );

  const { displayText } = useTypewriterCycle({
    words: authShowcase.content.typewriterWords,
    typeSpeed: 80,
    deleteSpeed: 50,
    pauseDuration: 2000,
  });

  return (
    <div className="relative hidden w-[474px] flex-col items-end justify-end overflow-hidden rounded-[28px] bg-fill-inverse px-12 pb-12 desktop-sm:flex xl:w-[533px] xl:pt-[396px] dark:bg-fill">
      <Image
        src={getCDNUrl(authShowcase.mainIcon)}
        alt="Chatly Icon"
        width={332}
        height={332}
        className="absolute top-[-58px] left-[-67px] object-cover mix-blend-luminosity"
      />
      <div className="flex flex-col gap-6">
        <AuthShowcaseContent
          titleLine1={authShowcase.content.titleLine1}
          titleLine2={authShowcase.content.titleLine2}
          description={authShowcase.content.description}
          displayText={displayText}
        />
        <AuthShowcaseModels modelIcons={authShowcase.modelIcons} />
      </div>
    </div>
  );
};
