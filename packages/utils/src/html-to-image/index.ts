import html2canvas from 'html2canvas';

export const htmlToImage = async (html: HTMLElement) => {
  const canvas = await html2canvas(html, {
    useCORS: true,
    allowTaint: false,
    scale: 2,
    backgroundColor: '#ffffff',
  });

  return new Promise<File>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Canvas is tainted or empty'));
        return;
      }
      resolve(new File([blob], 'thumbnail.png', { type: 'image/png' }));
    }, 'image/png');
  });
};

export const htmlToImageUrl = async (html: HTMLElement) => {
  const canvas = await htmlToImage(html);
  return URL.createObjectURL(canvas);
};
