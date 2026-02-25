import type { FC } from 'react';
import { Button } from '@repo/ui/button';
import { WithTooltip } from '@repo/ui/tooltip';

import { useUtilityTools } from './use-utility-tools';

export const UtilityTools: FC = () => {
  const { utilityTools, trackActionHandler } = useUtilityTools();
  return utilityTools.map((tool) => (
    <WithTooltip key={tool.label} content={tool.label}>
      <Button
        variant="icon-ghost"
        size="icon-xs"
        className="size-[30px] [&>svg]:size-[18px] [&>svg]:stroke-[1.2px]"
        onClick={() => trackActionHandler(tool.label, tool.onClick)}
        active={tool.active}
      >
        <tool.icon />
      </Button>
    </WithTooltip>
  ));
};
