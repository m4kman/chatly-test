import type { IndividualWidgetProps } from '@repo/types/chatbase';

export const handleChatbaseListener = ({
  alignment,
  hideWidget,
  isLaptop,
}: IndividualWidgetProps) => {
  const observer = new MutationObserver((_, obs) => {
    const bubbleButton = document.getElementById('chatbase-bubble-button');
    const bubbleWindow = document.getElementById('chatbase-bubble-window');

    if (bubbleButton && bubbleWindow) {
      // Inject styles for bubble button and bubble window
      if (alignment === 'left') {
        bubbleButton.style.left = '1rem';
        bubbleButton.style.right = 'auto';

        if (hideWidget) {
          bubbleButton.style.display = 'none';
        }

        bubbleWindow.style.left = '1rem';
        bubbleWindow.style.right = 'auto';
      } else {
        bubbleButton.style.right = '1rem';
        bubbleButton.style.left = 'auto';
        if (hideWidget) {
          bubbleButton.style.display = 'none';
        }

        if (isLaptop && !hideWidget) {
          bubbleButton.style.display = 'none';
          bubbleButton.click();
          bubbleWindow.style.display = 'block';
          bubbleWindow.style.bottom = '1rem';
        }

        bubbleWindow.style.right = '1rem';
        bubbleWindow.style.left = 'auto';
      }

      // Disconnect the observer since we found our elements
      obs.disconnect();
    }
  });

  // Start observing the document with the configured parameters
  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
};
