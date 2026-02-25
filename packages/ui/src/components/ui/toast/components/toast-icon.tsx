import type { FC } from 'react';
import type { Toast } from '../core/types';
import type { LoaderTheme } from './loader';
import { CheckCircleIcon } from '@repo/icons/check-circle';
import { CrossCircleIcon } from '@repo/icons/cross-circle';

import { InfoIcon } from '@repo/icons/info';

import { keyframes, styled } from 'goober';
import { LoaderIcon } from './loader';

const StatusWrapper = styled('div')`
  position: absolute;
`;

const IndicatorWrapper = styled('div')`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`;

const enter = keyframes`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`;

export const AnimatedIconWrapper = styled('div')`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${enter} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`;

export type IconThemes = Partial<{
  success: LoaderTheme;
  error: LoaderTheme;
  warning: LoaderTheme;
  info: LoaderTheme;
  loading: LoaderTheme;
}>;

export const ToastIcon: FC<{
  toast: Toast;
}> = ({ toast }) => {
  const { icon, type, iconTheme } = toast;
  if (icon !== undefined) {
    if (typeof icon === 'string') {
      return <AnimatedIconWrapper>{icon}</AnimatedIconWrapper>;
    }
    return icon;
  }

  if (type === 'blank') {
    return null;
  }

  return (
    <IndicatorWrapper>
      {type === 'loading' ? (
        <LoaderIcon {...iconTheme} />
      ) : (
        <StatusWrapper>
          {type === 'success' && <CheckCircleIcon className="text-success" />}
          {type === 'error' && <CrossCircleIcon className="text-critical" />}
          {type === 'warning' && <InfoIcon className="text-warning" />}
          {type === 'info' && <InfoIcon className="text-info" />}
        </StatusWrapper>
      )}
    </IndicatorWrapper>
  );
};
