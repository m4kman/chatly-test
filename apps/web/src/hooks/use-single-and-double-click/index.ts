import debounce from 'lodash/debounce';
import { useRef } from 'react';

const DELAY = 250;

interface UseSingleAndDoubleClickParams {
  onClick: () => void;
  onDoubleClick: () => void;
}

interface UseSingleAndDoubleClickReturn {
  handleClick: () => void;
  handleDoubleClick: () => void;
}

/**
 * Hook to handle single and double click events
 * @param params - Function params
 * @param params.onClick - Function to call on single click
 * @param params.onDoubleClick - Function to call on double click
 */
export const useSingleAndDoubleClick = ({
  onClick,
  onDoubleClick,
}: UseSingleAndDoubleClickParams): UseSingleAndDoubleClickReturn => {
  const clicks = useRef(0);
  const processClicksRef = useRef<ReturnType<typeof debounce> | null>(null);

  const getProcessClicks = () => {
    if (processClicksRef.current) {
      return processClicksRef.current;
    }

    processClicksRef.current = debounce(() => {
      if (clicks.current >= 2) onDoubleClick();
      else onClick();

      clicks.current = 0;
    }, DELAY);

    return processClicksRef.current;
  };

  const handleClick = () => {
    clicks.current++;
    getProcessClicks()();
  };

  const handleDoubleClick = () => {
    clicks.current++;
  };

  return { handleClick, handleDoubleClick };
};
