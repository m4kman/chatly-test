import type { ResolvedPos } from '@tiptap/pm/model';

import type { NodeWithAttrs } from '@/types/ai-docs';

export const extractCssPropertyFromStyle = (
  style: string | null,
  property: string
): string | null => {
  if (!style) return null;
  const regex = new RegExp(`${property}:\\s*([^;]+)`, 'i');
  const match = style.match(regex);
  return match ? match[1].trim() : null;
};

export const findCssPropertyInNode = (
  node: NodeWithAttrs | null,
  property: string
): string | null => {
  if (!node) return null;

  if (node.content?.length) {
    const nestedValue = node.content.reduce<string | null>(
      (found, child) => found ?? findCssPropertyInNode(child, property),
      null
    );
    if (nestedValue) return nestedValue;
  }

  return extractCssPropertyFromStyle(node.attrs?.style ?? null, property);
};

export const findCssPropertyFromPosition = (
  $pos: ResolvedPos,
  property: string
): string | null => {
  const depths = Array.from(
    { length: $pos.depth + 1 },
    (_, i) => $pos.depth - i
  );

  return depths.reduce<string | null>((found, depth) => {
    if (found) return found;

    const node = $pos.node(depth);
    const style = node.attrs?.style;

    if (typeof style === 'string') {
      const value = extractCssPropertyFromStyle(style, property);
      if (value) return value;
    }

    return null;
  }, null);
};
