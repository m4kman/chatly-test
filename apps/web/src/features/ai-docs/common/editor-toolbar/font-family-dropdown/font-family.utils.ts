import type { ResolvedPos } from '@tiptap/pm/model';

import type { NodeWithAttrs } from '@/types/ai-docs';

import { FONT_FAMILY_OPTIONS } from './font-family.constants';

export const extractFontFamilyFromStyle = (
  style: string | null
): string | null => {
  if (!style) return null;
  const match = style.match(/font-family:\s*([^;]+)/i);
  return match ? match[1].trim() : null;
};

export const parseFontFamily = (
  fontFamily: string | null | undefined
): string => {
  if (!fontFamily) return FONT_FAMILY_OPTIONS[0];

  const primaryFont = fontFamily.split(',')[0].trim();

  const unquoted = primaryFont.replace(/^["']|["']$/g, '');

  const matchedOption = FONT_FAMILY_OPTIONS.find(
    (option) => option.toLowerCase() === unquoted.toLowerCase()
  );

  if (!matchedOption) {
    FONT_FAMILY_OPTIONS.push(unquoted);
    return unquoted;
  }

  return matchedOption ?? unquoted ?? FONT_FAMILY_OPTIONS[0];
};

export const findFontFamilyInNode = (
  node: NodeWithAttrs | null
): string | null => {
  if (!node) return null;

  if (node.content?.length) {
    const nestedFontFamily = node.content.reduce<string | null>(
      (found, child) => found ?? findFontFamilyInNode(child),
      null
    );
    if (nestedFontFamily) return nestedFontFamily;
  }

  return extractFontFamilyFromStyle(node.attrs?.style ?? null);
};

// Traverse parent nodes from cursor position to find font-family
export const findFontFamilyFromPosition = (
  $pos: ResolvedPos
): string | null => {
  // Start from the deepest node and traverse up to parents
  const depths = Array.from(
    { length: $pos.depth + 1 },
    (_, i) => $pos.depth - i
  );

  return depths.reduce<string | null>((found, depth) => {
    if (found) return found;

    const node = $pos.node(depth);
    const style = node.attrs?.style;

    if (typeof style === 'string') {
      const fontFamily = extractFontFamilyFromStyle(style);
      if (fontFamily) return fontFamily;
    }

    return null;
  }, null);
};
