import type { FC } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';
import { useMemo } from 'react';
import { useShallow } from 'zustand/shallow';

interface AuthShowcaseModelsProps {
  modelIcons: string[];
}
export const AuthShowcaseModels: FC<AuthShowcaseModelsProps> = ({
  modelIcons,
}) => {
  const { chatModels, imageGenModels } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      chatModels: state.models,
      imageGenModels: state.imageGenModels,
    }))
  );

  const totalModels = useMemo(() => {
    return chatModels.length + imageGenModels.length;
  }, [chatModels, imageGenModels]);
  return (
    <div className="flex items-start justify-start">
      {modelIcons.map((icon) => (
        <div
          key={icon}
          className="-mr-2 size-8 shrink-0 overflow-hidden rounded-full border border-primary bg-white xl:size-9"
        >
          <Image
            src={getCDNUrl(icon)}
            alt=""
            width={36}
            height={36}
            className="size-full object-contain p-1.5"
          />
        </div>
      ))}
      <div className="-mr-2 flex h-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary bg-white p-2 xl:h-9">
        <p className="text-center text-label-md text-black xl:text-label-md">
          +{totalModels - modelIcons.length} more AI Models
        </p>
      </div>
    </div>
  );
};
