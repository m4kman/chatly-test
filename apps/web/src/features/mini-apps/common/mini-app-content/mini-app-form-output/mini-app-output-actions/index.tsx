import type { FC } from 'react';

import { MiniAppType } from '@/constants/mini-apps';
import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';

import { MiniAppFormOutputActionType } from '../mini-app-form-output.types';
import { CopyToClipboardButton } from './copy-to-clipboard-button';
import { DownloadResponseButton } from './download-response-button';
import { ExpandContractViewButton } from './expand-contract-view-button';

interface MiniAppOutputActionsProps {
  generatedResponse: string;
  isLoading: boolean;
  type: MiniAppFormOutputActionType;
  onClickExpandContractButton: () => void;
}

export const MiniAppOutputActions: FC<MiniAppOutputActionsProps> = ({
  onClickExpandContractButton,
  type,
  generatedResponse,
  isLoading,
}) => {
  const { appType } = useMiniAppContext();

  return (
    <div className="flex w-full items-center justify-end gap-2">
      <ExpandContractViewButton
        onClickExpandContractButton={onClickExpandContractButton}
        generatingResponse={isLoading}
        isDefaultView={type === MiniAppFormOutputActionType.DEFAULT_VIEW}
      />

      {appType === MiniAppType.DEFAULT && (
        <>
          <DownloadResponseButton
            generatingResponse={isLoading}
            correctedResponse={generatedResponse}
          />
          <CopyToClipboardButton
            generatingResponse={isLoading}
            correctedResponse={generatedResponse}
          />
        </>
      )}
    </div>
  );
};
