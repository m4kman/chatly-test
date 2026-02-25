import { DOM_ELEMENT_IDS } from '@repo/constants/dom';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useEffect } from 'react';

export const useChatbaseWidget = (hideWidget: boolean, isLaptop?: boolean) => {
  const isAnyDialogOpen = useDialogStore((state) => state.isAnyDialogOpen());

  useEffect(() => {
    // Check if script's already rendered the button
    // when component is mounted. If it has, then we
    // should show it, and hide it when unmounting.
    // This is to synchronize it's behavior with Intercom,
    // and show it exactly in it's specific layouts.
    const existingBubbleButton = document.getElementById(
      DOM_ELEMENT_IDS.CHATBASE_BUBBLE_BUTTON
    );
    const existingBubbleWindow = document.getElementById(
      DOM_ELEMENT_IDS.CHATBASE_BUBBLE_WINDOW
    );

    if (existingBubbleButton && existingBubbleWindow) {
      if (hideWidget || isAnyDialogOpen) {
        existingBubbleButton.style.display = 'none';
      } else if (isLaptop) {
        existingBubbleButton.style.display = 'none';
        existingBubbleButton.click();
        existingBubbleWindow.style.display = 'block';
        existingBubbleWindow.style.bottom = '0.75rem';
      } else {
        existingBubbleButton.style.display = 'block';
      }
    }

    return () => {
      const bubbleButton = document.getElementById(
        DOM_ELEMENT_IDS.CHATBASE_BUBBLE_BUTTON
      );
      const bubbleWindow = document.getElementById(
        DOM_ELEMENT_IDS.CHATBASE_BUBBLE_WINDOW
      );
      if (bubbleButton?.style) bubbleButton.style.display = 'none';
      if (bubbleWindow?.style) bubbleWindow.style.display = 'none';
      if (window?.chatbase) {
        window.chatbase.close();
      }
    };
  }, [hideWidget, isLaptop, isAnyDialogOpen]);
};
