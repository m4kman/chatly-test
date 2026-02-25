import type { Node } from '@tiptap/pm/model';
import { Heading } from '@tiptap/extension-heading';

export const ConditionalHeading = Heading.extend({
  renderHTML({
    node,
    HTMLAttributes,
  }: {
    node: Node;
    HTMLAttributes: Record<string, unknown>;
  }) {
    const hasOriginalStyle = HTMLAttributes.__hadOriginalStyle === true;

    if (hasOriginalStyle) {
      const { __hadOriginalStyle, ...attrs } = HTMLAttributes;

      const preservedAttrs: Record<string, unknown> = {};

      if (attrs.style) {
        preservedAttrs.style = attrs.style;
      }

      if (attrs.class) {
        preservedAttrs.class = attrs.class;
      }

      if (attrs.dataset && typeof attrs.dataset === 'object') {
        Object.assign(preservedAttrs, attrs.dataset);
      }

      const level = attrs.level ?? node.attrs.level ?? 1;
      const tag = `h${level}`;

      return [tag, preservedAttrs, 0];
    }

    const configuredAttrs =
      (this.options.HTMLAttributes as Record<string, unknown>) ?? {};
    const mergedAttrs = { ...configuredAttrs, ...HTMLAttributes };

    const { __hadOriginalStyle: _hadOriginalStyle, ...finalAttrs } =
      mergedAttrs;

    const level = node.attrs.level ?? 1;
    const tag = `h${level}`;

    return [tag, finalAttrs, 0];
  },
});
