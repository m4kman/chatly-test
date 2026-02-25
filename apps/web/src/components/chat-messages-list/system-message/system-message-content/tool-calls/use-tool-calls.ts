import type { SystemMessageContent } from '@/types/chat';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { isEmpty } from 'lodash';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SystemMessageTypeEnum } from '@/types/chat';

export const useToolCalls = ({
  content,
  currentToolName,
  minDisplayTime,
}: {
  content: SystemMessageContent;
  currentToolName: string | null;
  minDisplayTime?: number;
}) => {
  const allTools = useRemoteConfigStoreContext((state) => state.toolCalls);

  const [displayedToolName, setDisplayedToolName] = useState<string | null>(
    currentToolName
  );
  const displayStartTimeRef = useRef<number | null>(null);
  const currentToolNameRef = useRef(currentToolName);

  const toolToDisplay = useMemo(() => {
    const toolCalls = content[SystemMessageTypeEnum.TOOL_CALL];
    if (isEmpty(toolCalls)) return null;

    const toolNameToUse = minDisplayTime ? displayedToolName : currentToolName;

    if (toolNameToUse && toolCalls[toolNameToUse]) {
      return {
        tool: toolNameToUse,
        toolContent: toolCalls[toolNameToUse],
      };
    }

    const toolEntries = Object.entries(toolCalls);
    const lastTool = toolEntries[toolEntries.length - 1];
    return lastTool ? { tool: lastTool[0], toolContent: lastTool[1] } : null;
  }, [content, currentToolName, displayedToolName, minDisplayTime]);

  useEffect(() => {
    displayStartTimeRef.current ??= Date.now();
    currentToolNameRef.current = currentToolName;
    if (!minDisplayTime) {
      setDisplayedToolName(currentToolName);
      return undefined;
    }

    let timerId: NodeJS.Timeout;

    if (displayedToolName !== currentToolName && !displayStartTimeRef.current) {
      setDisplayedToolName(currentToolName);
      displayStartTimeRef.current = Date.now();
    } else if (displayStartTimeRef.current) {
      const elapsed = (Date.now() - displayStartTimeRef.current) / 1000;
      const remaining = (minDisplayTime - elapsed) * 1000;
      timerId = setTimeout(() => {
        setDisplayedToolName(currentToolNameRef.current);
        displayStartTimeRef.current = Date.now();
      }, remaining);
    }

    return () => clearTimeout(timerId);
  }, [currentToolName, displayedToolName, minDisplayTime]);

  return {
    toolToDisplay,
    allTools,
  };
};
