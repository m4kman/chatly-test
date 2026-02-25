import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { cn } from '@repo/ui/cn';

import { Divider } from '@/components/divider';

import { AuthShowcaseModels } from '../auth-showcase/auth-showcase-models';
import { AuthFormActionArea } from './auth-form-action-area';
import { AuthFormPrivacyTerms } from './auth-form-privacy-terms';
import { AuthFormTextContent } from './auth-form-text-content';

export const AuthForm: FC<PropsWithClassName> = ({ className }) => {
  const authShowcase = useRemoteConfigStoreContext(
    (state) => state.authShowcase
  );
  return (
    <div className="flex flex-col tablet:items-center tablet:justify-center">
      <div
        className={cn(
          'flex w-screen flex-col items-center justify-between gap-12 px-4 pt-12 pb-6 tablet:max-w-[432px] tablet:p-6 tablet:px-9 desktop-sm:w-[416px] desktop-sm:p-4 xl:w-[432px] xl:p-6',
          className
        )}
      >
        <div className="flex w-full flex-col gap-8">
          <AuthFormTextContent />
          <AuthFormActionArea />
        </div>
        <AuthFormPrivacyTerms />
      </div>
      <div className="flex flex-col desktop-sm:hidden">
        <Divider />
        <div className="p-6">
          <AuthShowcaseModels modelIcons={authShowcase.modelIcons} />
        </div>
      </div>
    </div>
  );
};
