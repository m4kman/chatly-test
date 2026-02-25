export const normalizeContent = (content: string): string => {
  return content.trim().replace(/\s+/g, ' ');
};

export const isEmptyContent = (content: string): boolean => {
  if (!content || content.trim() === '') return true;

  const normalized = content
    .replace(/<div style="padding: 60px 5rem;"><\/div>/g, '')
    .replace(/<div style="padding: 60px 5rem;"><p><\/p><\/div>/g, '')
    .replace(/<div style="padding: 60px 5rem;">\s*<\/div>/g, '')
    .replace(/<div style="padding: 60px 5rem;">\s*<p>\s*<\/p>\s*<\/div>/g, '');

  return normalizeContent(normalized) === '';
};
