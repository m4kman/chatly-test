import { defaultRehypePlugins } from 'streamdown';

/**
 * Extracts all headings from a markdown string.
 * @param markdown - The markdown string to extract headings from.
 * @param level - (Optional) The heading level to extract (1-6). If omitted, all levels are extracted.
 * @returns An array of headings.
 */
export const extractHeadingsFromMarkdown = (
  markdown: string,
  level?: number
): string[] => {
  const headingRegex = level
    ? new RegExp(`^(#{${level}}) (.*)$`, 'gm')
    : /^(#{1,6}) (.*)$/gm;
  const headings: string[] = [];

  let match: RegExpExecArray | null;
  for (
    match = headingRegex.exec(markdown);
    match !== null;
    match = headingRegex.exec(markdown)
  ) {
    headings.push(match[2].trim());
  }

  return headings;
};

export const getDefaultStreamdownPlugins = () => {
  const rehypePlugins = defaultRehypePlugins;

  delete rehypePlugins.harden;

  return Object.values(rehypePlugins);
};
