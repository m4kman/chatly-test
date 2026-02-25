import type { FC } from 'react';

import type { TooltipContentVariantsProps } from './tooltip.utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '.';

interface TooltipTemplateProps {
  size?: TooltipContentVariantsProps['size'];
}

export const TooltipTemplate: FC<TooltipTemplateProps> = ({ size = 'md' }) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>
          <p className="text-primary">Hover</p>
        </TooltipTrigger>
        <TooltipContent size={size}>
          <p>Add to library</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
