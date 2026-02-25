/**
 * Checks if a file type is an image.
 *
 * @param fileType - The MIME type string to check (e.g., 'image/jpeg', 'text/plain')
 * @returns `true` if the file type starts with 'image/', `false` otherwise
 *
 * @example
 * isFileTypeImage('image/png'); // returns true
 * isFileTypeImage('text/plain'); // returns false
 */
export const isFileTypeImage = (fileType: string) => {
  return fileType.startsWith('image/');
};

/**
 * Converts a URL to a Blob object.
 */

export const convertUrlToBlob = async (url: string): Promise<Blob> => {
  const repsonse = await fetch(url);

  return repsonse.blob();
};

export const getFileTypeLabel = (mimetype: string): string => {
  const subtype = mimetype.split('/')[1] ?? '';

  switch (subtype) {
    case 'vnd.openxmlformats-officedocument.spreadsheetml.sheet':
      return 'xlsx';
    case 'vnd.ms-excel':
      return 'xls';
    case 'vnd.openxmlformats-officedocument.wordprocessingml.document':
      return 'docx';
    case 'msword':
      return 'doc';
    case 'vnd.openxmlformats-officedocument.presentationml.presentation':
      return 'pptx';
    case 'vnd.ms-powerpoint':
      return 'ppt';
    case 'pdf':
      return 'pdf';
    case 'plain':
      return 'Text';
    default:
      return subtype || 'Selected file';
  }
};

/**
 * Reads a file and returns its contents as a base64-encoded data URL.
 * @param file - The file to read
 * @returns A promise that resolves with the data URL string
 */

export const readFileAsDataURL = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve(reader.result as string);
    };

    reader.onerror = () => {
      reject(new Error(`Failed to read file: ${file.name}`));
    };

    reader.onabort = () => {
      reject(new Error(`File reading aborted: ${file.name}`));
    };

    reader.readAsDataURL(file);
  });
};
