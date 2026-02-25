const INITIALS_CANVAS_SIZE = 96;

export const generateInitialsBlob = (initials: string): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = INITIALS_CANVAS_SIZE;
    canvas.height = INITIALS_CANVAS_SIZE;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      reject(new Error('Could not get canvas context'));
      return;
    }

    const half = INITIALS_CANVAS_SIZE / 2;

    ctx.fillStyle = '#6366f1';
    ctx.beginPath();
    ctx.arc(half, half, half, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.round(INITIALS_CANVAS_SIZE * 0.375)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials, half, half);

    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to create blob from canvas'));
    }, 'image/png');
  });
};
