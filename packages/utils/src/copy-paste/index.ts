const resetElementStyles = (element: HTMLElement) => {
  const computedStyle = window.getComputedStyle(element);
  if (computedStyle.backgroundColor !== 'rgba(0, 0, 0, 0)') {
    element.style.backgroundColor = 'transparent';
  }
  if (element.tagName.toLowerCase() !== 'a') {
    element.style.color = 'black';
  }
};

/**
 * Handles copying content without formatting.
 *
 * This function is used to copy content without formatting. It removes background color and text color from the copied content.
 *
 * @param event - Clipboard event.
 *
 * @remarks
 * This function should be called when copying by selecting content from system message to remove formatting.
 */
export const handleCopyWithoutStyles = (event: ClipboardEvent) => {
  event.preventDefault();

  const selection = window.getSelection();
  if (!selection) return;

  const range = selection.getRangeAt(0);
  const tempDiv = document.createElement('div');
  tempDiv.appendChild(range.cloneContents());

  const elements = tempDiv.querySelectorAll<HTMLElement>('*');
  elements.forEach((element) => {
    resetElementStyles(element);
  });

  if (event.clipboardData) {
    // Converting to text/html and text/plain to support different target applications (e.g. Google Docs, Notion)
    event.clipboardData.setData('text/html', tempDiv.innerHTML);
    event.clipboardData.setData('text/plain', tempDiv.textContent || '');
  }
};
